/**
 * 02 - 接口（Interface）与类型别名（Type Alias）
 *
 * 运行方式：npx ts-node 02_interfaces/index.ts
 */

// ─── 1. 接口基础 ──────────────────────────────────────────────────
interface User {
  id: number;
  name: string;
  email?: string; // ? 表示可选属性
  readonly createdAt: Date; // readonly 表示只读
}

const alice: User = {
  id: 1,
  name: "Alice",
  createdAt: new Date("2024-01-01"),
};

// alice.createdAt = new Date(); // ❌ 编译报错：只读属性不可修改

// ─── 2. 接口继承 ──────────────────────────────────────────────────
interface Admin extends User {
  role: "super" | "editor";
  permissions: string[];
}

const bob: Admin = {
  id: 2,
  name: "Bob",
  role: "editor",
  permissions: ["read", "write"],
  createdAt: new Date(),
};

// ─── 3. 接口描述函数 ──────────────────────────────────────────────
interface Formatter {
  (value: string, upper: boolean): string;
}

const fmt: Formatter = (value, upper) =>
  upper ? value.toUpperCase() : value.toLowerCase();

// ─── 4. 接口描述索引签名 ──────────────────────────────────────────
interface StringMap {
  [key: string]: string;
}

const headers: StringMap = {
  "Content-Type": "application/json",
  Authorization: "Bearer token123",
};

// ─── 5. 类型别名 type ─────────────────────────────────────────────
// type 可以做 interface 做不到的事：联合类型、元组、基本类型别名
type Point = { x: number; y: number };
type ID = string | number;
type Callback = (err: Error | null, data?: string) => void;

// ─── 6. interface vs type：关键区别 ──────────────────────────────
// interface 可以声明合并（同名自动合并），type 不行
interface Window {
  title: string;
}
interface Window {
  ts: boolean; // 与上面合并，Window 现在有 title 和 ts 两个属性
}

// type 支持条件类型、映射类型等高级操作（后面章节会讲）
type Nullable<T> = T | null; // 泛型类型别名
type MaybeString = Nullable<string>;

// ─── 7. 交叉类型（&）─────────────────────────────────────────────
type WithTimestamp = { createdAt: Date; updatedAt: Date };
type Product = { id: number; name: string; price: number } & WithTimestamp;

const laptop: Product = {
  id: 101,
  name: "Laptop Pro",
  price: 9999,
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 02 接口与类型别名 ===");
console.log("User:", alice.name, alice.email ?? "(无邮箱)");
console.log("Admin:", bob.name, "角色:", bob.role);
console.log("Formatter:", fmt("Hello World", true));
console.log("Headers:", headers["Content-Type"]);
console.log("Product:", laptop.name, "$" + laptop.price);

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 定义一个 Vehicle 接口（brand, speed, year），再定义 ElectricVehicle
//    继承 Vehicle 并新增 batteryCapacity 属性，创建一个实例并打印
// 2. 用 type 定义一个 Result<T> = { success: true; data: T } | { success: false; error: string }
//    写一个函数 parseJson(str: string): Result<object>，捕获异常返回对应结构
// 3. 定义带索引签名的接口 ScoreBoard { [name: string]: number }，
//    写一个函数计算平均分
