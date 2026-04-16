/**
 * 01 - 基础类型与变量声明
 *
 * 运行方式：npx ts-node 01_basics/index.ts
 */

// ─── 1. 基本类型注解 ───────────────────────────────────────────────
const tsName: string = "TypeScript";
const version: number = 5.0;
const isAwesome: boolean = true;

// undefined / null
let undef: undefined = undefined;
let nul: null = null;

// any（尽量避免使用，但要认识它）
let anything: any = 42;
anything = "now I'm a string"; // 不报错，any 放弃了类型检查

// unknown（比 any 更安全的"不知道类型"）
let mystery: unknown = "hello";
// console.log(mystery.toUpperCase()); // ❌ 不能直接用，需要先收窄类型
if (typeof mystery === "string") {
  console.log("unknown 收窄后使用:", mystery.toUpperCase()); // ✅
}

// never（永远不会有值，例如抛出异常的函数返回值）
function throwError(msg: string): never {
  throw new Error(msg);
}

// ─── 2. 数组与元组 ────────────────────────────────────────────────
const nums: number[] = [1, 2, 3];
const strs: Array<string> = ["a", "b", "c"]; // 泛型写法，与上行等价

// 元组：固定长度+固定类型的数组
const pair: [string, number] = ["age", 25];
console.log(`元组示例: ${pair[0]} = ${pair[1]}`);

// ─── 3. 联合类型 ──────────────────────────────────────────────────
let id: string | number = "abc-123";
id = 456; // 两种类型都合法

function printId(val: string | number) {
  if (typeof val === "string") {
    console.log("字符串 ID:", val.toUpperCase());
  } else {
    console.log("数字 ID:", val.toFixed(0));
  }
}

// ─── 4. 字面量类型 ────────────────────────────────────────────────
type Direction = "up" | "down" | "left" | "right";

function move(dir: Direction) {
  console.log("方向:", dir);
}

// ─── 5. 类型断言 ──────────────────────────────────────────────────
// DOM 类型断言示例（浏览器环境）：
// const input = document.createElement("input");
// const val = (input as HTMLInputElement).value;

// 非空断言（! 操作符）
const maybeNull: string | null = "hello";
const definitelyString = maybeNull!; // 告诉 TS "我保证不是 null"
console.log("非空断言:", definitelyString.length);

// ─── 6. 练习：补全函数类型注解 ────────────────────────────────────
// TODO: 为下面的函数参数和返回值添加正确的类型注解
// 提示：参数是两个数字，返回布尔值
function isGreater(a: number, b: number): boolean {
  return a > b;
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 01 基础类型 ===");
console.log(`${tsName} v${version}, awesome: ${isAwesome}`);
printId("abc-123");
printId(456);
move("up");
console.log("isGreater(5, 3):", isGreater(5, 3));
console.log("数组:", nums);
console.log("字符串数组:", strs);

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 声明一个元组类型 [string, number, boolean]，赋值并打印
// 2. 写一个函数，参数为 unknown，判断是否为数字并返回它的平方，否则返回 0
// 3. 定义字面量联合类型 Status = "loading" | "success" | "error"，
//    写一个函数根据不同 Status 打印不同消息
