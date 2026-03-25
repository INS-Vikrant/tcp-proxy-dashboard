# 🚀 TCP Proxy Server with Admin Dashboard

A high-performance **TCP proxy server** built using Node.js, featuring:

* ⚡ Event-driven architecture
* 🔄 Connection queue system
* 📊 Real-time admin dashboard
* 🔐 Basic authentication security

---

## 📌 Features

* ✅ Handles up to **1000 concurrent connections**
* ✅ Automatic **connection queueing**
* ✅ **Bi-directional TCP forwarding**
* ✅ Built-in **admin monitoring panel**
* ✅ Lightweight & fast (no heavy frameworks)

---

## 🧠 Use Case

This proxy is ideal for:

* Network traffic forwarding
* Load balancing experiments
* Mining proxy setups
* Backend socket routing
* Learning TCP-level networking

---

## ⚙️ Configuration

Edit these variables in `proxy-server.js`:

```js
const LOCAL_PORT = 8088;
const ADMIN_PORT = 8058;

const POOL_HOST = 'pool.hashvault.pro';
const POOL_PORT = 8888;

const USERNAME = 'admin';
const PASSWORD = 'password';

const MAX_CONNECTIONS = 1000;
```

---

## ▶️ How to Run

### 1. Install Node.js

```bash
sudo apt install nodejs npm -y
```

### 2. Install dependencies

```bash
npm install basic-auth
```

### 3. Run the server

```bash
node proxy-server.js
```

---

## 🌐 Access Points

| Service         | URL                    |
| --------------- | ---------------------- |
| Proxy Server    | `tcp://localhost:8088` |
| Admin Dashboard | http://localhost:8058  |

---

## 🔐 Admin Login

Use credentials defined in code:

```
Username: admin
Password: password
```

---

## ⚡ How It Works

### 1. TCP Proxy Flow

```
Client → Proxy → Target Server
```

* Accepts incoming TCP connections
* Opens connection to remote server
* Pipes data both directions

---

### 2. Connection Management

* Uses `Map()` to track active clients
* Enforces `MAX_CONNECTIONS`
* Extra connections go into **queue**
* Queue auto-processes when slots free

---

### 3. Queue System

```js
if (connections.size >= MAX_CONNECTIONS) {
    connectionQueue.push(clientSocket);
}
```

* Prevents overload
* Ensures stability under heavy traffic

---

### 4. Admin Dashboard

* Built with native `http` module
* Displays:

  * Active connection count
  * Client IP list

---

## 📊 Performance Design

| Feature           | Benefit          |
| ----------------- | ---------------- |
| Event-driven I/O  | High scalability |
| No blocking calls | Fast response    |
| Lightweight core  | Low memory usage |
| Queue system      | Prevents crashes |

---

## 🔍 Comparison with Other Tools

| Tool             | Pros                      | Cons                     |
| ---------------- | ------------------------- | ------------------------ |
| **This Project** | Lightweight, customizable | No GUI (basic HTML only) |
| Nginx            | Production-grade          | Complex config           |
| HAProxy          | Very powerful             | Hard to learn            |
| Node Proxy libs  | Easy setup                | Less control             |

---

## ⚠️ Limitations

* Basic authentication only (no JWT/OAuth)
* No encryption (use TLS wrapper if needed)
* Single target server (no load balancing yet)

---

## 🚀 Future Improvements

* 🔐 HTTPS/TLS support
* ⚖️ Multi-target load balancing
* 📈 WebSocket dashboard (real-time updates)
* 🧠 Smart traffic routing
* 📊 Graph analytics

---

## 📄 License

MIT License — free to use and modify.

---

## 👨‍💻 Author

**Soul Project**

---

## ⭐ Final Thoughts

This project demonstrates:

* Deep understanding of **TCP networking**
* Efficient **resource management**
* Real-world **scaling patterns**

Perfect for:

* Developers learning networking
* Backend engineers
* Security researchers

---

🔥 Build. Scale. Control your network.
