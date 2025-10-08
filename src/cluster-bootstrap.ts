import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cluster from 'node:cluster';
import os from 'node:os';


const cpuCount = os.cpus().length;

async function bootstrap() {
  // Type guard to help TypeScript
  if (cluster.isPrimary) {
    console.log(`🧠 Primary process ${process.pid} is running`);
    console.log(`➡️ Spawning ${cpuCount} workers...\n`);

    for (let i = 0; i < cpuCount; i++) {
      cluster.fork();
    }

    cluster.on('exit', (worker) => {
      console.log(`💀 Worker ${worker.process.pid} died. Restarting...`);
      cluster.fork();
    });
  } else {
    // Worker process
    const app = await NestFactory.create(AppModule);
    await app.listen(3000);
    console.log(`✅ Worker ${process.pid} started on port 3000`);
  }
}

bootstrap().catch((err) => console.error(err));