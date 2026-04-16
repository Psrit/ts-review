/**
 * 05 - 类（Class）与面向对象
 *
 * 运行方式：npx ts-node 05_classes/index.ts
 */

// ─── 1. 基础类与访问修饰符 ────────────────────────────────────────
class Animal {
  public name: string;          // 公开（默认）
  protected species: string;    // 子类可访问，外部不可
  private _age: number;         // 仅本类可访问

  constructor(name: string, species: string, age: number) {
    this.name = name;
    this.species = species;
    this._age = age;
  }

  // getter / setter
  get age(): number {
    return this._age;
  }
  set age(val: number) {
    if (val < 0) throw new Error("年龄不能为负");
    this._age = val;
  }

  describe(): string {
    return `${this.name} (${this.species})，${this._age} 岁`;
  }
}

// ─── 2. 继承 ──────────────────────────────────────────────────────
class Dog extends Animal {
  private breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, "Canis lupus familiaris", age);
    this.breed = breed;
  }

  // 方法覆盖（override）
  override describe(): string {
    // 可访问 protected species
    return `${super.describe()}，品种：${this.breed}`;
  }

  bark(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

// ─── 3. 构造函数参数简写 ──────────────────────────────────────────
// 在参数前加 public/private/protected，自动生成属性赋值
class Point {
  constructor(
    public x: number,
    public y: number
  ) {}

  distanceTo(other: Point): number {
    return Math.sqrt((this.x - other.x) ** 2 + (this.y - other.y) ** 2);
  }

  toString(): string {
    return `(${this.x}, ${this.y})`;
  }
}

// ─── 4. 实现接口 ──────────────────────────────────────────────────
interface Serializable {
  serialize(): string;
  deserialize(data: string): void;
}

interface Printable {
  print(): void;
}

class Config implements Serializable, Printable {
  private data: Record<string, unknown> = {};

  set(key: string, value: unknown): void {
    this.data[key] = value;
  }

  get(key: string): unknown {
    return this.data[key];
  }

  serialize(): string {
    return JSON.stringify(this.data);
  }

  deserialize(raw: string): void {
    this.data = JSON.parse(raw);
  }

  print(): void {
    console.log("Config:", JSON.stringify(this.data, null, 2));
  }
}

// ─── 5. 静态成员 ──────────────────────────────────────────────────
class IdGenerator {
  private static counter = 0;

  static next(): number {
    return ++IdGenerator.counter;
  }

  static reset(): void {
    IdGenerator.counter = 0;
  }
}

// ─── 6. 抽象类 ────────────────────────────────────────────────────
abstract class Shape {
  abstract area(): number;
  abstract perimeter(): number;

  // 非抽象方法可以有实现
  describe(): string {
    return `面积: ${this.area().toFixed(2)}, 周长: ${this.perimeter().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super();
  }
  area(): number { return Math.PI * this.radius ** 2; }
  perimeter(): number { return 2 * Math.PI * this.radius; }
}

class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super();
  }
  area(): number { return this.width * this.height; }
  perimeter(): number { return 2 * (this.width + this.height); }
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 05 类与面向对象 ===");

const dog = new Dog("Buddy", 3, "Golden Retriever");
console.log(dog.describe());
dog.bark();
dog.age = 4;
console.log("After birthday:", dog.describe());

const p1 = new Point(0, 0);
const p2 = new Point(3, 4);
console.log(`距离 ${p1} 到 ${p2}:`, p1.distanceTo(p2));

const cfg = new Config();
cfg.set("theme", "dark");
cfg.set("lang", "zh");
cfg.print();
const raw = cfg.serialize();
const cfg2 = new Config();
cfg2.deserialize(raw);
cfg2.print();

console.log("ID:", IdGenerator.next(), IdGenerator.next(), IdGenerator.next());

const shapes: Shape[] = [new Circle(5), new Rectangle(3, 4)];
shapes.forEach(s => console.log(s.constructor.name, "→", s.describe()));

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 设计一个 LinkedList<T> 类，实现 append(val)、prepend(val)、
//    remove(val)、toArray() 方法，并有正确的类型
// 2. 用抽象类实现 Logger 体系：
//    abstract class Logger { abstract log(msg: string): void }
//    派生 ConsoleLogger 和 FileLogger（FileLogger 只打印到内存数组模拟）
// 3. 实现单例模式：class AppConfig { private constructor() {} static getInstance() }
