type TNullable<T> = T | null;

type TOptionalValue<T> = T | undefined;

type TValueOf<T> = T[keyof T];

type TPrettify<T> = {
  [K in keyof T]: T[K];
} & {};

export type { TNullable, TOptionalValue, TValueOf, TPrettify };
