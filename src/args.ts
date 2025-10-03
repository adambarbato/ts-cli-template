import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

/**
 * CLI argument interface
 */
export interface CLIArgs {
  message: string;
  secondMessage: string;
  thirdMessage?: string;
}

/**
 * Parse command-line arguments
 * Keeps all yargs configuration isolated so the main CLI file stays small.
 */
export function parseArgs(): CLIArgs {
  const argv = yargs(hideBin(process.argv))
    .scriptName('barbato-cli-template')
    .usage('Usage: $0 <message> [options]')
    .command('$0 <message>', 'Message to log out', (y) =>
      y.positional('message', {
        type: 'string',
        describe: 'First message',
      }),
    )
    .option('secondMessage', {
      alias: 's',
      type: 'string',
      describe: 'Second message with default',
      default: 'Default message!',
    })
    .option('thirdMessage', {
      alias: 't',
      type: 'string',
      describe: 'Optional third message',
    })
    .check((args) => {
      if (!args.secondMessage) {
        // Won't ever hit this example because it is given a default value
        throw new Error('Second message is required');
      }
      return true;
    })
    .strict()
    .help()
    .parseSync();

  return argv as unknown as CLIArgs;
}

export default parseArgs;
