import yargs from "yargs";
import prng from "./prng";
import cipher from "./cipher";
import decipher from "./decipher";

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
  .command({
    command: "cipher",
    describe: "Encrypt a file",
    handler: ({ password, salt, size, input, output }) => {
      cipher(password, salt, size, input, output);
    },
    builder: {
      password: {
        alias: "p",
        description: "The password to encrypt the file with",
        type: "string",
      },
      salt: {
        description: "The salt to encrypt the file with",
        type: "string",
      },
      size: {
        choices: [128, 192, 256] as const,
        description: "The size of the key",
        default: 128,
      },
      input: {
        alias: "i",
        type: "string",
        demandOption: true,
        requiresArg: true,
        description: "The file to encrypt",
      },
      output: {
        alias: "o",
        type: "string",
        demandOption: true,
        requiresArg: true,
        description: "The file to output the encrypted file to",
      },
    },
  })
  .command({
    command: "decipher",
    describe: "Decrypt a file",
    handler: ({ password, salt, size, input, output }) => {
      decipher(password, salt, size, input, output);
    },
    builder: {
      password: {
        alias: "p",
        description: "The password to decrypt the file with",
        type: "string",
      },
      salt: {
        description: "The salt to decrypt the file with",
        type: "string",
      },
      size: {
        choices: [128, 192, 256] as const,
        description: "The size of the key",
        default: 128,
      },

       input: {
        alias: "i",
        type: "string",
        demandOption: true,
        requiresArg: true,
        description: "The file to encrypt",
      },
      output: {
        alias: "o",
        type: "string",
        demandOption: true,
        requiresArg: true,
        description: "The file to output the encrypted file to",
      },
    },
  })
  .demandCommand(1, 'You need at least one command before moving on')
  .help();

console.log(argv);