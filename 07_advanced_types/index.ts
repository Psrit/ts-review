/**
 * 07 - 高级类型
 *
 * 涵盖：工具类型、条件类型、映射类型、模板字面量类型、类型收窄
 *
 * 运行方式：npx ts-node 07_advanced_types/index.ts
 */

// ─── 1. 内置工具类型 ──────────────────────────────────────────────
interface UserProfile {
  id: number;
  name: string;
  email: string;
  password: string;
  age?: number;
}

// Partial<T>：所有属性变可选
type PartialUser = Partial<UserProfile>;

// Required<T>：所有属性变必填
type RequiredUser = Required<UserProfile>;

// Readonly<T>：所有属性变只读
type ReadonlyUser = Readonly<UserProfile>;

// Pick<T, K>：只保留指定属性
type PublicUser = Pick<UserProfile, "id" | "name" | "email">;

// Omit<T, K>：排除指定属性
type SafeUser = Omit<UserProfile, "password">;

// Record<K, V>：构造键值映射
type UserByRole = Record<"admin" | "user" | "guest", UserProfile[]>;

// Exclude<T, U>：从联合类型中排除
type NumberOrString = number | string | boolean;
type OnlyPrimitive = Exclude<NumberOrString, boolean>; // number | string

// Extract<T, U>：从联合类型中提取
type OnlyString = Extract<NumberOrString, string>; // string

// NonNullable<T>：去除 null 和 undefined
type MaybeStr = string | null | undefined;
type DefiniteStr = NonNullable<MaybeStr>; // string

// ReturnType<T>：获取函数返回值类型
function fetchUser() {
  return { id: 1, name: "Alice" };
}
type FetchResult = ReturnType<typeof fetchUser>; // { id: number; name: string }

// Parameters<T>：获取函数参数类型元组
function createUser(name: string, age: number, admin: boolean) {}
type CreateUserParams = Parameters<typeof createUser>; // [string, number, boolean]

// ─── 2. 条件类型 ──────────────────────────────────────────────────
type IsString<T> = T extends string ? "yes" : "no";
type Test1 = IsString<string>;   // "yes"
type Test2 = IsString<number>;   // "no"

// 在联合类型上分发
type ToArray<T> = T extends any ? T[] : never;
type NumberOrStringArray = ToArray<number | string>; // number[] | string[]

// infer：在条件类型中推断类型
type UnpackArray<T> = T extends (infer Item)[] ? Item : T;
type StrItem = UnpackArray<string[]>; // string
type NumItem = UnpackArray<number>;   // number

type UnpackPromise<T> = T extends Promise<infer R> ? R : T;
type Resolved = UnpackPromise<Promise<{ id: number }>>; // { id: number }

// ─── 3. 映射类型 ──────────────────────────────────────────────────
// 手动实现 Partial
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

// 将所有属性改为 getter 风格的函数
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type UserGetters = Getters<Pick<UserProfile, "name" | "email">>;
// 得到 { getName: () => string; getEmail: () => string }

// ─── 4. 模板字面量类型 ────────────────────────────────────────────
type EventName = "click" | "focus" | "blur";
type HandlerName = `on${Capitalize<EventName>}`; // "onClick" | "onFocus" | "onBlur"

type CSSUnit = "px" | "em" | "rem" | "%";
type CSSValue = `${number}${CSSUnit}`;
// 合法: "16px", "1.5em" — 但注意运行时仍需验证

// ─── 5. 类型收窄（Type Narrowing）────────────────────────────────
type Cat = { kind: "cat"; meow(): void };
type Dog = { kind: "dog"; bark(): void };
type Pet = Cat | Dog;

// 判别联合（Discriminated Union）：用 kind 字段收窄
function makeSound(pet: Pet): void {
  if (pet.kind === "cat") {
    pet.meow(); // TS 知道这里是 Cat
  } else {
    pet.bark(); // TS 知道这里是 Dog
  }
}

// 自定义类型守卫（Type Guard）
function isCat(pet: Pet): pet is Cat {
  return pet.kind === "cat";
}

// ─── 6. 实战示例：构建类型安全的表单验证 ─────────────────────────
type Validator<T> = (value: T) => string | null; // null = 合法

type FormSchema<T> = {
  [K in keyof T]: Validator<T[K]>;
};

interface LoginForm {
  username: string;
  password: string;
}

const loginValidators: FormSchema<LoginForm> = {
  username: (v) => v.length >= 3 ? null : "用户名至少3个字符",
  password: (v) => v.length >= 8 ? null : "密码至少8个字符",
};

function validate<T>(data: T, schema: FormSchema<T>): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};
  for (const key in schema) {
    const error = schema[key](data[key]);
    if (error) errors[key] = error;
  }
  return errors;
}

// ─── 验证运行 ─────────────────────────────────────────────────────
console.log("=== 07 高级类型 ===");

const safeUser: SafeUser = { id: 1, name: "Alice", email: "a@b.com" };
console.log("SafeUser:", safeUser);

const cat: Cat = { kind: "cat", meow() { console.log("Meow~"); } };
const dog: Dog = { kind: "dog", bark() { console.log("Woof!"); } };
makeSound(cat);
makeSound(dog);
console.log("isCat(cat):", isCat(cat));
console.log("isCat(dog):", isCat(dog));

const errors1 = validate({ username: "ab", password: "short" }, loginValidators);
console.log("Validation errors:", errors1);

const errors2 = validate({ username: "alice", password: "securepass" }, loginValidators);
console.log("Validation ok:", errors2); // {}

// ─── 挑战题 ───────────────────────────────────────────────────────
// 1. 实现 DeepPartial<T>：递归将所有嵌套属性变为可选
// 2. 实现 FlattenObject<T>：将 { a: { b: number } } 变为 { 'a.b': number }
//    提示：使用模板字面量类型 + 递归条件类型
// 3. 用映射类型实现 EventMap：
//    给定 type Events = { click: MouseEvent; keydown: KeyboardEvent }
//    生成 { onClick: (e: MouseEvent) => void; onKeydown: (e: KeyboardEvent) => void }
