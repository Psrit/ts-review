/**
 * 04 - 泛型（Generics）
 *
 * 运行方式：npx ts-node 04_generics/index.ts
 */

// ─── 1. 泛型函数 ──────────────────────────────────────────────────
// 没有泛型时需要用 any，失去类型安全
function identityAny(value: any): any {
  return value;
}

// 用泛型保留类型信息
function identity<T>(value: T): T {
  return value;
}

const num = identity(42);       // T 推断为 number
const str = identity("hello");  // T 推断为 string

// ─── 2. 泛型接口 ──────────────────────────────────────────────────
interface Box<T> {
  value: T;
  label: string;
}

const numBox: Box<number> = { value: 100, label: "数字盒" };
const strBox: Box<string> = { value: "secret", label: "字符串盒" };

// ─── 3. 泛型类 ────────────────────────────────────────────────────
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

// ─── 4. 泛型约束（extends）────────────────────────────────────────
// 约束 T 必须有 length 属性
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

// 约束键名必须是对象的合法 key（keyof）
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ─── 5. 多个类型参数 ──────────────────────────────────────────────
function zip<A, B>(arr1: A[], arr2: B[]): [A, B][] {
  const len = Math.min(arr1.length, arr2.length);
  return Array.from({ length: len }, (_, i) => [arr1[i], arr2[i]]);
}

// ─── 6. 泛型工具函数示例 ──────────────────────────────────────────
// 实现一个简单的 Result 类型
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function tryCatch<T>(fn: () => T): Result<T> {
  try {
    return { ok: true, value: fn() };
  } catch (e) {
    return { ok: false, error: e as Error };
  }
}

// ─── 7. 默认类型参数 ──────────────────────────────────────────────
interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  message: string;
}

function makeResponse<T = unknown>(data: T, status = 200): ApiResponse<T> {
  return { data, status, message: status === 200 ? "OK" : "Error" };
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 04 泛型 ===");
console.log("identity num:", num);
console.log("identity str:", str);
console.log("numBox:", numBox);
console.log("strBox:", strBox);

const stack = new Stack<number>();
stack.push(1);
stack.push(2);
stack.push(3);
console.log("stack peek:", stack.peek());
console.log("stack pop:", stack.pop());
console.log("stack size:", stack.size);

console.log("getLength('hello'):", getLength("hello"));
console.log("getLength([1,2,3]):", getLength([1, 2, 3]));

const user = { name: "Alice", age: 30 };
console.log("getProperty name:", getProperty(user, "name"));
console.log("getProperty age:", getProperty(user, "age"));

const zipped = zip([1, 2, 3], ["a", "b", "c"]);
console.log("zip:", zipped);

const good = tryCatch(() => JSON.parse('{"a":1}'));
const bad = tryCatch(() => JSON.parse("not json"));
console.log("tryCatch ok:", good);
console.log("tryCatch err:", bad.ok === false ? bad.error.message : "");

const res = makeResponse({ id: 1, name: "Test" });
console.log("makeResponse:", res);

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 实现泛型函数 groupBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, T[]>
//    将数组按 keyFn 的结果分组
//    示例：groupBy([{type:'a',v:1},{type:'b',v:2},{type:'a',v:3}], x => x.type)
//    → { a: [...], b: [...] }
//
// 2. 实现 deepFreeze<T>(obj: T): Readonly<T>，递归冻结对象（运行时）
//    用 as const 类比理解编译期的 Readonly
//
// 3. 实现一个简单的 EventEmitter<Events> 类，
//    Events 是一个 { [eventName: string]: any[] } 形状的类型，
//    on(event, listener) 和 emit(event, ...args) 有正确的类型推断
