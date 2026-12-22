// TypeScript
import type { Readable } from "node:stream";
import * as path from "node:path";

export enum Direction {
  Up = 1,
  Down,
  Left = "LEFT",
}

export interface User {
  readonly id: number;
  name: string;
  email?: string;
  roles: Array<"admin" | "editor">;
  [key: string]: unknown;
}

type Nullable<T> = T | null;
type Keys = keyof User;
type ReadonlyDeep<T> = { readonly [K in keyof T]: T[K] extends object ? ReadonlyDeep<T[K]> : T[K] };

declare const VERSION: string;
declare global {
  interface Window {
    appVersion: string;
  }
}

namespace Utils {
  export const clamp = (value: number, min = 0, max = 100): number =>
    Math.min(Math.max(value, min), max);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function first<T extends { length: number }>(items: T[]): Nullable<T> {
  return items.length > 0 ? items[0] : null;
}

abstract class Repository<T extends User> implements Iterable<T> {
  protected items = new Map<number, T>();
  private static instances = 0;

  constructor(public readonly name: string) {
    Repository.instances++;
  }

  abstract validate(item: T): boolean;

  add(item: T): this {
    if (!this.validate(item)) throw new Error(`Invalid item ${item.id}`);
    this.items.set(item.id, item);
    return this;
  }

  *[Symbol.iterator](): Iterator<T> {
    yield* this.items.values();
  }
}

function log<This, Args extends unknown[], Result>(
  original: (this: This, ...args: Args) => Result,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>,
) {
  return function (this: This, ...args: Args): Result {
    console.log(`Calling ${String(context.name)} with`, args);
    return original.apply(this, args);
  };
}

class UserRepository extends Repository<User> {
  @log
  validate(user: User): boolean {
    return /^[^@\s]+@[^@\s]+$/.test(user.email ?? "") && user.name !== "";
  }
}

const repo = new UserRepository("users");
const config = { retries: 3, file: path.join("a", "b") } as const satisfies Record<string, unknown>;
let stream!: Readable;
const count = <number>(config.retries as unknown);
