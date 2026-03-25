const net = require('net');
const http = require('http');
const auth = require('basic-auth');

const LOCAL_PORT = 8088;  // Single proxy port
const ADMIN_PORT = 8058;  // Single dashboard port
const POOL_HOST = 'pool.hashvault.pro';
const POOL_PORT = 8888;
const USERNAME = 'SOULPAPA';
const PASSWORD = 'SOULCRACKS@90';
const MAX_CONNECTIONS = 1000;

const connections = new Map();
const connectionQueue = [];

// TCP Proxy Server
const proxyServer = net.createServer((clientSocket) => {
    const clientIP = clientSocket.remoteAddress;

    // Enforce connection limit and queue excess requests
    if (connections.size >= MAX_CONNECTIONS) {
        console.warn(`Max connections reached: ${MAX_CONNECTIONS}, queueing request...`);
        connectionQueue.push(clientSocket);
        return;
    }

    connections.set(clientIP, clientSocket);
    console.log(`New connection: ${clientIP} (${connections.size} total)`);

    const poolSocket = net.connect({ port: POOL_PORT, host: POOL_HOST });

    // Efficient event-driven data handling
    clientSocket.on('data', (data) => {
        if (poolSocket.writable) poolSocket.write(data);
    });

    poolSocket.on('data', (data) => {
        if (clientSocket.writable) clientSocket.write(data);
    });

    // Error handling & cleanup
    clientSocket.on('error', () => cleanupConnection(clientIP, clientSocket));
    poolSocket.on('error', () => cleanupConnection(clientIP, poolSocket));
    clientSocket.on('close', () => cleanupConnection(clientIP, clientSocket));

    function cleanupConnection(ip, socket) {
        connections.delete(ip);
        if (socket) socket.destroy();
        processQueue();
    }
});

// Process queued connections efficiently
function processQueue() {
    while (connections.size < MAX_CONNECTIONS && connectionQueue.length > 0) {
        const nextClient = connectionQueue.shift();
        proxyServer.emit('connection', nextClient);
    }
}

// Start proxy server
proxyServer.listen(LOCAL_PORT, '0.0.0.0', () => {
    console.log(`Proxy running on port ${LOCAL_PORT}`);
});

// Admin Dashboard
const adminServer = http.createServer((req, res) => {
    const credentials = auth(req);
    if (!credentials || credentials.name !== USERNAME || credentials.pass !== PASSWORD) {
        res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Dashboard"' });
        return res.end('Access denied');
    }

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(`<h2>Active Connections: ${connections.size}</h2><ul>`);
    connections.forEach((_, ip) => res.write(`<li>${ip}</li>`));
    res.end('</ul>');
});

adminServer.listen(ADMIN_PORT, '0.0.0.0', () => {
    console.log(`Admin dashboard running on port ${ADMIN_PORT}`);
});
