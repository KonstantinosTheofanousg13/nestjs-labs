import { sleep } from './sleep';

export async function retry<T>(
  fn: (attempt: number) => Promise<T>,
  attempts = 3,
  baseDelayMs = 100,
): Promise<T> {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn(i);
    } catch (err) {
      if (i === attempts) {
        throw err;
      }
      const delayMs = baseDelayMs * 2 ** (i - 1);
      console.log(`[retry] attempt ${i} failed, waiting ${delayMs} ms`);
      await sleep(delayMs);
    }
  }
  throw new Error('unreachable');
}
