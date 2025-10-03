#!/usr/bin/env bun
import { CLIArgs, parseArgs } from './args';
import { exampleFunction } from './index';
import { ExampleInterface } from './types';

/* ---------------------------------- Main ----------------------------------- */

async function main() {
  const opts: CLIArgs = parseArgs();
  console.log(`Second arg: ${opts.secondMessage}`);
  if (opts.thirdMessage) {
    console.log(`Third arg: ${opts.thirdMessage}`);
  }

  const exampleInterface: ExampleInterface = { message: opts.message };
  exampleFunction(exampleInterface);
}

/* --------------------------------- Execute --------------------------------- */

if (import.meta.main) {
  main().catch((err) => {
    console.error('Unexpected error:', err);
    process.exit(1);
  });
}
