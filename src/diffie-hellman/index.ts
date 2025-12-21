import * as crypto from 'crypto';

const diffhellman = (
  encoding: crypto.BinaryToTextEncoding,
  from?: {
    prime: string;
    primeEncoding: crypto.BinaryToTextEncoding;
    generator: string;
    generatorEncoding: crypto.BinaryToTextEncoding;
    publicKey: string;
    publicKeyEncoding: crypto.BinaryToTextEncoding;
    privateKey: string;
    privateKeyEncoding: crypto.BinaryToTextEncoding;
  }
) => {
  if (!from) {
    const dh = crypto.createDiffieHellmanGroup("modp14"); //128-bit
    const publicKey = dh.generateKeys();

    return {
      prime: dh.getPrime().toString(encoding),
      generator: dh.getGenerator().toString(encoding),
      publicKey: publicKey.toString(encoding),
      privateKey: dh.getPrivateKey().toString(encoding), //no share
    };
  } else {
    const dh = crypto.createDiffieHellman(
      from.prime,
      from.primeEncoding,
      from.generator,
      from.generatorEncoding
    );

    dh.setPrivateKey(from.privateKey, from.privateKeyEncoding);
    dh.setPublicKey(from.publicKey, from.publicKeyEncoding);

    const secret = dh.computeSecret(from.publicKey, from.publicKeyEncoding);

    return {
      prime: dh.getPrime().toString(encoding),
      generator: dh.getGenerator().toString(encoding),
      publicKey: dh.getPublicKey().toString(encoding),
      privateKey: dh.getPrivateKey().toString(encoding),
      secret: secret.toString(encoding),
    };
  };
};

export default diffhellman;