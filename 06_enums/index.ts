/**
 * 06 - 枚举（Enum）
 *
 * 运行方式：npx ts-node 06_enums/index.ts
 */

// ─── 1. 数值枚举（默认）──────────────────────────────────────────
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right, // 3
}

console.log("Direction.Up:", Direction.Up);           // 0
console.log("Direction[0]:", Direction[0]);           // "Up" (反向映射)

// 指定起始值
enum HttpStatus {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  Unauthorized = 401,
  NotFound = 404,
  InternalError = 500,
}

// ─── 2. 字符串枚举（推荐用于序列化/调试）────────────────────────
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
}

// 字符串枚举没有反向映射
console.log("Color.Red:", Color.Red); // "RED"

// ─── 3. const 枚举（编译时内联，不生成对象，性能更好）────────────
const enum Weekday {
  Mon = 1,
  Tue,
  Wed,
  Thu,
  Fri,
  Sat,
  Sun,
}

const today: Weekday = Weekday.Wed;
// 编译后 today 直接变成数字 3，不保留枚举对象

// ─── 4. 枚举作为类型使用 ─────────────────────────────────────────
function getStatusMessage(status: HttpStatus): string {
  switch (status) {
    case HttpStatus.OK:          return "Success";
    case HttpStatus.Created:     return "Resource Created";
    case HttpStatus.BadRequest:  return "Bad Request";
    case HttpStatus.Unauthorized:return "Unauthorized";
    case HttpStatus.NotFound:    return "Not Found";
    case HttpStatus.InternalError: return "Internal Server Error";
    default:
      // 穷举检查：如果枚举新增了 case 而这里没处理，_exhaustive 会报错
      const _exhaustive: never = status;
      return "Unknown";
  }
}

// ─── 5. 枚举 vs 字面量联合类型 ───────────────────────────────────
// 现代 TS 推荐用字面量联合类型替代简单枚举，更轻量
type Status = "pending" | "running" | "done" | "failed";

function describeStatus(s: Status): string {
  const map: Record<Status, string> = {
    pending: "等待中",
    running: "运行中",
    done:    "已完成",
    failed:  "已失败",
  };
  return map[s];
}

// ─── 6. 位标志枚举（Bitmask）─────────────────────────────────────
const enum Permission {
  None    = 0,
  Read    = 1 << 0,  // 1
  Write   = 1 << 1,  // 2
  Execute = 1 << 2,  // 4
}

function hasPermission(userPerm: number, required: Permission): boolean {
  return (userPerm & required) === required;
}

const myPerm = Permission.Read | Permission.Write; // 3
console.log("Has Read:", hasPermission(myPerm, Permission.Read));     // true
console.log("Has Execute:", hasPermission(myPerm, Permission.Execute)); // false

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 06 枚举 ===");
console.log("Direction.Left:", Direction.Left);
console.log("HttpStatus.NotFound:", HttpStatus.NotFound);
console.log("getStatusMessage(404):", getStatusMessage(HttpStatus.NotFound));
console.log("getStatusMessage(200):", getStatusMessage(HttpStatus.OK));
console.log("Color values:", Color.Red, Color.Green, Color.Blue);
console.log("Today (Wed):", today);
console.log("Status: pending →", describeStatus("pending"));
console.log("Status: done →", describeStatus("done"));

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 定义一个 LogLevel 枚举（Debug=0, Info, Warn, Error），
//    写一个 Logger 类，构造时接受最低日志级别，
//    只打印 >= 该级别的日志
// 2. 用字面量联合类型重写 Direction，对比与枚举的异同
// 3. 用位标志枚举实现文件权限系统：
//    Permission { Read, Write, Execute }，
//    写函数 grantPermission / revokePermission / checkPermission
