import yargs from "yargs";
import prng from "./prng";

const { argv } = yargs
  .options({})
  .command({
    command: 'prng',
    describe: 'Pseudo-Random Number Generator',
    handler: ({type, size, min, max, encoding}) => {
        console.log(prng(type, size, min, max, encoding));
    },
    builder: {
        type: {
            choices: ["bytes","int","uuid"] as const,
            describe: '',
            demandOption: true,
        },
        size: {
            alias: 's',
            description: 'ramdom bytes size',
            default: 16,
        },

        min : {
            type: 'number',
            default: 0,
        },
        max : {
            type: 'number',
            default: 100,
        },
        encoding : {
            alias: 'enc',
            choices: [
                "ascii",
                "base64",
                "base64url",
                "hex",
                "latin1",
                "utf8",
                "utf-8",
                "binary",
                "utf16le",
                "utf-16le",
                "ucs2",
                "ucs-2",
            ] as const,
            default: 'hex',
        },
    },
  })
  .demandCommand(1, 'You need at least one command before moving on')
  .help();

console.log(argv);