/**
 * 03 - 函数类型与重载
 *
 * 运行方式：npx ts-node 03_functions/index.ts
 */

// ─── 1. 参数与返回值注解 ──────────────────────────────────────────
function add(a: number, b: number): number {
  return a + b;
}

// 箭头函数
const multiply = (a: number, b: number): number => a * b;

// ─── 2. 可选参数与默认值 ──────────────────────────────────────────
function greet(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

function buildUrl(base: string, path?: string): string {
  return path ? `${base}/${path}` : base;
}

// ─── 3. 剩余参数（Rest Parameters）─────────────────────────────
function sum(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

// ─── 4. 函数类型签名 ──────────────────────────────────────────────
type BinaryOp = (a: number, b: number) => number;

const divide: BinaryOp = (a, b) => {
  if (b === 0) throw new Error("除数不能为 0");
  return a / b;
};

// ─── 5. 函数重载（Overloads）─────────────────────────────────────
// 根据参数类型返回不同类型的结果，需要先写多个"重载签名"，再写"实现签名"
function format(value: number): string;
function format(value: string): string;
function format(value: Date): string;
function format(value: number | string | Date): string {
  if (typeof value === "number") return value.toFixed(2);
  if (typeof value === "string") return value.trim();
  return value.toISOString().split("T")[0];
}

// ─── 6. this 参数（TypeScript 特有）──────────────────────────────
interface Counter {
  count: number;
  increment(this: Counter): void;
}

const counter: Counter = {
  count: 0,
  increment() {
    this.count++;
  },
};

// ─── 7. 高阶函数与回调类型 ────────────────────────────────────────
function applyTwice<T>(fn: (x: T) => T, value: T): T {
  return fn(fn(value));
}

const double = (x: number) => x * 2;
const addExclaim = (s: string) => s + "!";

// ─── 8. void 与 never ─────────────────────────────────────────────
// void：函数不返回有意义的值（可以 return undefined）
function log(msg: string): void {
  console.log("[LOG]", msg);
}

// never：函数永远不会正常返回（抛异常或死循环）
function panic(msg: string): never {
  throw new Error(msg);
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 03 函数类型 ===");
console.log("add(3, 4):", add(3, 4));
console.log("multiply(3, 4):", multiply(3, 4));
console.log("greet('TS'):", greet("TS"));
console.log("greet('TS', 'Hi'):", greet("TS", "Hi"));
console.log("buildUrl('https://example.com'):", buildUrl("https://example.com"));
console.log("buildUrl + path:", buildUrl("https://example.com", "api/v1"));
console.log("sum(1,2,3,4,5):", sum(1, 2, 3, 4, 5));
console.log("format(3.14159):", format(3.14159));
console.log("format('  hello  '):", format("  hello  "));
console.log("format(new Date()):", format(new Date()));
counter.increment();
counter.increment();
console.log("counter.count:", counter.count);
console.log("applyTwice double 3:", applyTwice(double, 3));
console.log("applyTwice addExclaim 'wow':", applyTwice(addExclaim, "wow"));
log("函数类型学习完毕");

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 写一个重载函数 toArray：
//    - toArray(s: string): string[]  → 将字符串按字符拆分
//    - toArray(n: number): number[]  → 返回 0..n-1 的数组
// 2. 实现 pipe 函数：接受一系列 (x: number) => number 的函数，
//    返回将它们依次应用的新函数
//    示例：pipe(double, x => x+1)(3)  → double(3)=6, 6+1=7
// 3. 写一个 memoize<T, R>(fn: (arg: T) => R): (arg: T) => R 函数，
//    缓存已计算过的结果（T 需要可以作为 Map 的 key）
