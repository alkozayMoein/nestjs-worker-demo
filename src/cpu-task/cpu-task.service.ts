import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { Worker } from 'worker_threads';
import { join } from 'path';

@Injectable()
export class CpuTaskService {
  async computeSum(input: number): Promise<number> {
    return new Promise((resolve, reject) => {
      const worker = new Worker(
        join(__dirname, 'workers/heavy.worker.js'), // .js at runtime!
        { 
          // Optional: set resource limits
          // resourceLimits: { maxOldGenerationSizeMb: 128 }
        }
      );

      worker.on('message', (data: { success: boolean; result?: number; error?: string }) => {
        if (data.success && data.result !== undefined) {
          resolve(data.result);
        } else {
          reject(new InternalServerErrorException(data.error || 'Worker failed'));
        }
      });

      worker.on('error', (err) => {
        reject(new InternalServerErrorException(`Worker error: ${err.message}`));
      });

      worker.on('exit', (code) => {
        if (code !== 0) {
          reject(new InternalServerErrorException(`Worker exited with code ${code}`));
        }
      });

      worker.postMessage({ input });
    });
  }
}