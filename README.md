# TypeScript 复习指南

由浅入深的 TypeScript 知识点复习材料，每个章节包含可运行的代码示例和练习题。

## 快速开始

```bash
# 安装依赖
npm install

# 运行任意章节
npx ts-node 01_basics/index.ts
npx ts-node 02_interfaces/index.ts
# ...以此类推
```

## 章节目录

| 章节 | 主题 | 核心内容 |
|------|------|----------|
| [01_basics](./01_basics/index.ts) | 基础类型与变量声明 | string/number/boolean、any/unknown/never、数组与元组、联合类型、字面量类型、类型断言 |
| [02_interfaces](./02_interfaces/index.ts) | 接口与类型别名 | interface 定义、继承、函数类型、索引签名、type vs interface、交叉类型 |
| [03_functions](./03_functions/index.ts) | 函数类型与重载 | 参数注解、可选/默认/剩余参数、函数重载、this 参数、高阶函数、void/never |
| [04_generics](./04_generics/index.ts) | 泛型 | 泛型函数/接口/类、泛型约束（extends）、多类型参数、工具函数实战 |
| [05_classes](./05_classes/index.ts) | 类与面向对象 | 访问修饰符、getter/setter、继承、接口实现、静态成员、抽象类 |
| [06_enums](./06_enums/index.ts) | 枚举 | 数值枚举、字符串枚举、const enum、位标志、枚举 vs 字面量联合 |
| [07_advanced_types](./07_advanced_types/index.ts) | 高级类型 | Partial/Pick/Omit/Record 等、条件类型、infer、映射类型、模板字面量类型、类型收窄 |
| [08_modules](./08_modules/index.ts) | 模块与命名空间 | import/export、默认导出、命名空间、动态导入 |
| [09_async](./09_async/index.ts) | 异步与 Promise | Promise<T>、async/await、错误处理、Promise.all/allSettled/race/any、异步迭代器 |
| [10_decorators](./10_decorators/index.ts) | 装饰器（进阶） | 类装饰器、方法装饰器、属性装饰器、参数装饰器、装饰器工厂 |

## 学习建议

1. **按顺序学习**：章节之间有递进关系，建议从 01 开始
2. **动手修改**：每章代码都可以直接运行，尝试修改类型注解看编译器报什么错
3. **完成挑战题**：每章末尾有挑战题，是巩固知识的好方法
4. **查看编译结果**：运行 `npx tsc` 查看 `dist/` 目录，了解 TS 编译后的 JS 代码

## 常用命令

```bash
# 类型检查（不生成文件）
npx tsc --noEmit

# 编译所有文件到 dist/
npx tsc

# 运行特定章节
npx ts-node <章节路径>/index.ts
```

## TypeScript 版本

本教程使用 TypeScript 6.x，支持最新特性。
