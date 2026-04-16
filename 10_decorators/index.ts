/**
 * 10 - 装饰器（Decorators）
 *
 * TypeScript 5.0+ 支持标准 ECMAScript Decorators
 * 本示例使用 experimentalDecorators（tsconfig 中已启用）
 *
 * 运行方式：npx ts-node 10_decorators/index.ts
 */

// ─── 1. 类装饰器 ──────────────────────────────────────────────────
// 接收类的构造函数，可修改/替换类
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`[sealed] ${constructor.name} 已被密封`);
}

// 装饰器工厂：返回装饰器的函数，可接收参数
function logger(prefix: string) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
      constructor(...args: any[]) {
        super(...args);
        console.log(`[${prefix}] 创建实例，参数:`, args);
      }
    };
  };
}

@sealed
@logger("MyClass")
class Greeter {
  constructor(private name: string) {}

  greet(): string {
    return `Hello, ${this.name}!`;
  }
}

// ─── 2. 方法装饰器 ────────────────────────────────────────────────
// 可用于修改方法行为：日志、缓存、权限检查等
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`[log] 调用 ${propertyKey}，参数:`, args);
    const result = original.apply(this, args);
    console.log(`[log] ${propertyKey} 返回:`, result);
    return result;
  };
  return descriptor;
}

// 方法装饰器工厂
function validate(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    if (args.some(arg => typeof arg !== "number")) {
      throw new TypeError("所有参数必须是数字");
    }
    return original.apply(this, args);
  };
  return descriptor;
}

class Calculator {
  @log
  @validate
  add(a: number, b: number): number {
    return a + b;
  }

  @log
  multiply(a: number, b: number): number {
    return a * b;
  }
}

// ─── 3. 属性装饰器 ────────────────────────────────────────────────
function readonly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false,
    configurable: false,
  });
}

function defaultValue(value: any) {
  return function (target: any, propertyKey: string) {
    target[propertyKey] = value;
  };
}

class Config {
  @readonly
  @defaultValue("production")
  env!: string;

  @defaultValue(3000)
  port!: number;
}

// ─── 4. 访问器装饰器 ──────────────────────────────────────────────
function enumerable(value: boolean) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    descriptor.enumerable = value;
  };
}

class Person {
  private _name: string = "";

  @enumerable(false)
  get name(): string {
    return this._name;
  }
  set name(val: string) {
    this._name = val;
  }
}

// ─── 5. 参数装饰器 ────────────────────────────────────────────────
// 用于收集元数据（需 reflect-metadata 库配合，此处仅演示）
const requiredParams: Record<string, number[]> = {};

function required(target: any, propertyKey: string, parameterIndex: number) {
  const key = `${target.constructor.name}.${propertyKey}`;
  if (!requiredParams[key]) requiredParams[key] = [];
  requiredParams[key].push(parameterIndex);
}

function validateParams(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const key = `${target.constructor.name}.${propertyKey}`;
    const required = requiredParams[key] || [];
    for (const idx of required) {
      if (args[idx] === undefined || args[idx] === null) {
        throw new Error(`参数 ${idx} 是必需的`);
      }
    }
    return original.apply(this, args);
  };
  return descriptor;
}

class UserService {
  @validateParams
  createUser(@required name: string, @required email: string, age?: number) {
    console.log(`创建用户: ${name}, ${email}, age: ${age ?? "未提供"}`);
  }
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 10 装饰器 ===");

const greeter = new Greeter("World");
console.log(greeter.greet());

const calc = new Calculator();
console.log("add(3, 4):", calc.add(3, 4));
console.log("multiply(5, 6):", calc.multiply(5, 6));

const cfg = new Config();
console.log("Config.env:", cfg.env);
console.log("Config.port:", cfg.port);

const person = new Person();
person.name = "Alice";
console.log("Person.name:", person.name);

const userService = new UserService();
userService.createUser("Bob", "bob@example.com");
userService.createUser("Carol", "carol@example.com", 25);

try {
  // 测试参数验证：传入 undefined 触发运行时错误
  userService.createUser("Dave", undefined as any);
} catch (e) {
  console.log("参数验证错误:", (e as Error).message);
}

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 实现 @debounce(ms) 方法装饰器，延迟执行并合并快速连续调用
//    提示：需要保存 timeout ID 在实例上
//
// 2. 实现 @memoize 方法装饰器，缓存函数返回值
//    提示：用 Map 存储参数 → 结果
//
// 3. 实现 @inject(token) 属性装饰器，模拟依赖注入：
//    将 token 对应的实例注入到属性中
//    可配合一个简单的容器 class Container { register(token, instance); get(token) }
