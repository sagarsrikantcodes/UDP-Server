# Node.js UDP Client-Server Demo 🚀

A lightweight, production-ready UDP (User Datagram Protocol) client and server implementation using Node.js's native `node:dgram` module. 

This repository fills in the missing client-side implementation for testing UDP communication locally.

---

## 📂 Project Structure

```text
udp-server
├── server.js         # UDP Server (listens on port 41234)
└── client.js         # UDP Client (sends message and awaits echo)
```

---

## 🛠️ Setup Instructions

### 1. Running the Demo

Open two separate terminal windows.

#### Step 1: Start the Server
In the first terminal, start the UDP server:
```bash
node server.js
```

#### Step 2: Run the Client
In the second terminal, run the UDP client to send a message:
```bash
node client.js
```

---

## 📊 Expected Output

When working correctly, your terminals will display the following successful logs:

### Server Terminal
```text
Server listening on 0.0.0.0:41234
Server received: Hello Server! from 127.0.0.1:50707
Echoed message back to client.
```

### Client Terminal
```text
Message sent to localhost:41234
Client received response: "hello: Hello Server!" from 127.0.0.1:41234
```

---

## 💡 Technical Notes
* **`0.0.0.0`**: The server binds to all available network interfaces.
* **Ephemeral Ports**: The random port on the server log (e.g., `50707`) is dynamically assigned by the OS to the client for receiving the back-channel response.
* **Lifecycle**: The client automatically closes its socket connection via `client.close()` immediately after receiving the echo to cleanly exit the Node.js process.

## 🤝 Credits & Acknowledgements

* **`server.js`**: Originally created by **CodersGyan** as part of their backend cohort materials.

Original Source: https://github.com/codersgyan/backend-cohort-1.0/tree/main/udp-server

* **`client.js`**: Created as a custom addition to complete the end-to-end local testing workflow.