/**
 * 09 - 异步编程与 Promise 类型
 *
 * 运行方式：npx ts-node 09_async/index.ts
 */

// ─── 1. Promise 基础类型 ──────────────────────────────────────────
// Promise<T> 中 T 是 resolve 的值类型
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchNumber(): Promise<number> {
  return new Promise((resolve, reject) => {
    if (Math.random() > 0.1) {
      resolve(Math.floor(Math.random() * 100));
    } else {
      reject(new Error("随机失败！"));
    }
  });
}

// ─── 2. async/await ───────────────────────────────────────────────
async function getDoubled(): Promise<number> {
  const n = await fetchNumber();
  return n * 2;
}

// async 函数的返回类型自动包裹为 Promise
async function greetAsync(name: string): Promise<string> {
  await delay(10); // 模拟异步操作
  return `Hello, ${name}!`;
}

// ─── 3. 错误处理 ──────────────────────────────────────────────────
async function safeFetch(): Promise<number | null> {
  try {
    return await fetchNumber();
  } catch (err) {
    if (err instanceof Error) {
      console.error("捕获错误:", err.message);
    }
    return null;
  }
}

// ─── 4. Promise 并发 API ──────────────────────────────────────────
async function runParallel(): Promise<void> {
  // Promise.all：全部成功才继续，一个失败则整体失败
  const [a, b, c] = await Promise.all([
    fetchNumber(),
    fetchNumber(),
    fetchNumber(),
  ]);
  console.log("Promise.all 结果:", a, b, c);

  // Promise.allSettled：不管成功失败，全部等待
  const results = await Promise.allSettled([
    fetchNumber(),
    Promise.reject(new Error("故意失败")),
    fetchNumber(),
  ]);
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(`allSettled[${i}] 成功:`, r.value);
    } else {
      console.log(`allSettled[${i}] 失败:`, r.reason.message);
    }
  });

  // Promise.race：第一个完成（无论成败）
  // Promise.any：第一个成功（ES2021）
}

// ─── 5. 自定义带泛型的异步工具 ────────────────────────────────────
// 模拟 API 响应结构
interface ApiData<T> {
  data: T;
  status: number;
  timestamp: number;
}

async function apiRequest<T>(
  url: string,
  mockData: T
): Promise<ApiData<T>> {
  await delay(20); // 模拟网络延迟
  return {
    data: mockData,
    status: 200,
    timestamp: Date.now(),
  };
}

// ─── 6. 异步迭代器（Async Generator）────────────────────────────
async function* paginate<T>(
  items: T[],
  pageSize: number
): AsyncGenerator<T[], void, unknown> {
  for (let i = 0; i < items.length; i += pageSize) {
    await delay(10); // 模拟每页加载
    yield items.slice(i, i + pageSize);
  }
}

// ─── 7. 实战：串行执行 vs 并行执行 对比 ──────────────────────────
async function sequential(): Promise<number[]> {
  const results: number[] = [];
  for (let i = 0; i < 3; i++) {
    results.push(await fetchNumber()); // 一个接一个
  }
  return results;
}

async function parallel(): Promise<number[]> {
  return Promise.all([fetchNumber(), fetchNumber(), fetchNumber()]); // 同时发起
}

// ─── 主流程 ───────────────────────────────────────────────────────
async function main(): Promise<void> {
  console.log("=== 09 异步编程 ===");

  const msg = await greetAsync("TypeScript");
  console.log(msg);

  const doubled = await getDoubled();
  console.log("getDoubled:", doubled);

  const safe = await safeFetch();
  console.log("safeFetch:", safe);

  await runParallel();

  const apiRes = await apiRequest("/users/1", { id: 1, name: "Alice" });
  console.log("apiRequest:", apiRes.data, "status:", apiRes.status);

  // 异步迭代
  const all = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  for await (const page of paginate(all, 3)) {
    console.log("Page:", page);
  }

  const t1 = Date.now();
  await sequential();
  console.log("顺序耗时:", Date.now() - t1, "ms");

  const t2 = Date.now();
  await parallel();
  console.log("并行耗时:", Date.now() - t2, "ms");
}

main().catch(console.error);

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 实现 retry<T>(fn: () => Promise<T>, times: number): Promise<T>
//    失败时自动重试，超过次数后抛出最后一个错误
//
// 2. 实现 timeout<T>(promise: Promise<T>, ms: number): Promise<T>
//    超过 ms 毫秒未完成则 reject(new Error('Timeout'))
//    提示：用 Promise.race
//
// 3. 实现 asyncQueue(concurrency: number)：限制并发数的任务队列，
//    enqueue(fn: () => Promise<void>): Promise<void>
//    同时最多 concurrency 个任务在执行
