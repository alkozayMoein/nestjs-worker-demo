import { parentPort } from 'worker_threads';

interface Payload {
  input: number;
}

parentPort?.on('message', (payload: Payload) => {
  try {
    // Simulate CPU-heavy task: sum from 1 to n
    let sum = 0;
    for (let i = 1; i <= payload.input; i++) {
      sum += i;
    }
    parentPort?.postMessage({ success: true, result: sum });
  } catch (err: any) {
    parentPort?.postMessage({ success: false, error: err.message });
  }
});