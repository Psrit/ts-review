/**
 * 数学工具模块 - 供 08_modules/index.ts 导入演示
 */

export const PI = 3.14159265358979;

export type MathOperation = (a: number, b: number) => number;

export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
