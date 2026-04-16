/**
 * 08 - 模块与命名空间
 *
 * 运行方式：npx ts-node 08_modules/index.ts
 */

// ─── 1. 导入其他文件的模块 ────────────────────────────────────────
import { add, multiply, PI, type MathOperation } from "./math";
import * as MathUtils from "./math";
import Logger, { LogLevel } from "./logger";

// ─── 2. 使用导入的内容 ────────────────────────────────────────────
const op: MathOperation = (a, b) => a - b;

console.log("=== 08 模块 ===");
console.log("add(3, 4):", add(3, 4));
console.log("multiply(3, 4):", multiply(3, 4));
console.log("PI:", PI);
console.log("自定义 op(10, 3):", op(10, 3));

// 命名空间导入
console.log("MathUtils.add(1, 2):", MathUtils.add(1, 2));
console.log("MathUtils.PI:", MathUtils.PI);

// ─── 3. 使用 Logger 模块 ──────────────────────────────────────────
const logger = new Logger("App", LogLevel.Debug);
logger.debug("调试信息");
logger.info("应用启动");
logger.warn("内存使用率 85%");
logger.error("数据库连接失败");

const prodLogger = new Logger("Prod", LogLevel.Warn);
prodLogger.debug("这条不会打印"); // 低于 Warn 级别
prodLogger.warn("这条会打印");

// ─── 4. 动态导入（Dynamic Import）────────────────────────────────
// 演示语法（Node.js 环境中 ts-node 支持）
async function loadMathDynamic() {
  const math = await import("./math");
  console.log("动态导入 add(5, 6):", math.add(5, 6));
}

loadMathDynamic().catch(console.error);

// ─── 5. 命名空间（namespace）─────────────────────────────────────
// 注意：现代 TS 项目通常用 ES 模块代替命名空间
// 命名空间主要用于：声明文件(.d.ts)、旧代码组织
namespace Geometry {
  export interface Point {
    x: number;
    y: number;
  }

  export function distance(a: Point, b: Point): number {
    return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
  }

  export namespace Color {
    export const RED = "#FF0000";
    export const GREEN = "#00FF00";
  }
}

const p1: Geometry.Point = { x: 0, y: 0 };
const p2: Geometry.Point = { x: 3, y: 4 };
console.log("Geometry.distance:", Geometry.distance(p1, p2));
console.log("Geometry.Color.RED:", Geometry.Color.RED);

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 新建 utils/string.ts，导出以下函数并在此 import 使用：
//    - capitalize(s: string): string
//    - truncate(s: string, maxLen: number): string
//    - camelToSnake(s: string): string
// 2. 新建 types/index.ts，集中导出复用的接口类型，
//    在 index.ts 中 import 并使用
// 3. 尝试用 declare module 扩展第三方模块类型（模块增强）
