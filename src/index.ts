import { ExampleInterface } from './types';

export function exampleFunction(arg: ExampleInterface) {
  console.log(`Hello ${arg.message}`);
}

export type { ExampleInterface } from './types';
