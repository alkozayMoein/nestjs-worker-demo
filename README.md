# 🏗️ NestJS with Worker Threads & Cluster Mode

A production-ready example demonstrating how to scale a **NestJS** application using:

- ✅ **Worker Threads** for CPU-intensive tasks (without blocking the event loop)  
- ✅ **Cluster Mode** to utilize all CPU cores for maximum throughput  

Perfect for building high-performance APIs that handle both I/O-heavy and CPU-heavy workloads.

---

## 🚀 Features

- **Non-blocking CPU tasks** via `worker_threads`
- **Multi-core scaling** using Node.js `cluster`
- **TypeScript-first** with full type safety
- **Clean architecture** following NestJS best practices
- **Zero external dependencies** (uses only Node.js built-ins)

---

## 📦 Prerequisites

- Node.js **v20+** (v20 recommended)
- yarn
- NestJS CLI (optional, for scaffolding)

```bash
yarn add -g @nestjs/cli  # optional
```

## 🛠️ Installation

1. **Clone or create the project**

  ```bash
    # 1. Create project
    git clone https://github.com/your-username/nestjs-worker-threads-cluster-demo
  
    # OR (if you're creating from scratch):
    nest new nestjs-worker-demo --package-manager yarn
    cd nestjs-worker-demo

    # 2. Install dependencies
    yarn install worker_threads

    # 3. Replace files with the code below

    # 4. Build & run
    yarn run build

    # Run single instance (with Worker Threads)
    node dist/main.js

    # OR run in Cluster mode
    node dist/cluster-bootstrap.js

    # Install required types (critical for cluster/worker types)
    yarn add -D @types/node@^18
  ```
  

2. **Replace files with the code from this guide (see File Structure below)**
3. **Ensure tsconfig.json includes Node.js types:**

  ```json
  {
    "compilerOptions": {
      "types": ["node"]
      // ... other options
    }
  }
  ```
4. **Build the project**

  ```bash
  npm run build
  ```



▶️ Usage
🔹 Run in Single-Process Mode (with Worker Threads)
```bash
node dist/main.js
```
 - Your main app runs on one process
 - CPU-heavy tasks (/api/sum/:n) are offloaded to Worker Threads
 - Ideal for development or single-core environments

🔹 Run in Cluster Mode (Multi-Core)
```bash
node dist/cluster-bootstrap.js
```
 - Spawns one worker per CPU core
 - Each worker runs a full NestJS instance
 - Perfect for production deployments


🧪 Test the API
Once the server is running, try these endpoints:

 - GET /api/hello
    Returns a simple message with process ID
 - GET /api/sum/100000000
    Computes sum from 1 to N using a Worker Thread

```bash
# Example
curl http://localhost:3000/api/sum/100000000
# → { "input": 100000000, "sum": 5000000050000000, "pid": 12345 }
```

💡 Notice that even during heavy computation, /api/hello remains responsive! 

📁 File Structure

    src/
    ├── main.ts                  # Standard NestJS entry
    ├── cluster-bootstrap.ts     # Cluster mode entry (multi-core)
    ├── app.module.ts
    ├── app.controller.ts
    └── cpu-task/
        ├── cpu-task.module.ts
        ├── cpu-task.service.ts
        └── workers/
            └── heavy.worker.ts  # Plain worker (no NestJS)

🔑 Key Insight: Worker files must be plain TypeScript/JavaScript (no NestJS decorators or injections). 


📈 When to Use What?
 - File processing, encryption, data crunching
    ✅ Worker Threads
 - High request concurrency (APIs, web servers)
    ✅ Cluster Mode
 - Both CPU-heavy + high concurrency
    ✅ Cluster + Worker Threads


🧩 Production Tips
 - Use PM2 or Docker to manage cluster processes
 - For complex background jobs, consider BullMQ + Redis instead of raw workers
 - Monitor event loop delay to detect blocking code
 - Set resource limits on workers for stability:
 
    ```ts
    new Worker(file, { resourceLimits: { maxOldGenerationSizeMb: 256 } })
    ```

🤝 Contributing
Feel free to open an issue or PR for improvements, bug fixes, or additional examples (e.g., Docker, BullMQ, testing).


💡 Remember: Node.js is single-threaded for JavaScript execution — but with Worker Threads and Cluster, you can build truly scalable applications without leaving the ecosystem. 
