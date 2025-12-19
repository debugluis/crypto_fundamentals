import * as crypto from 'crypto';
import { PathLike, readFileSync } from 'fs';

const hmac = (
    algorithm: string,
    key: string,
    encoding: crypto.BinaryToTextEncoding,
    imput: PathLike
) => {
return crypto.createHmac(algorithm, Buffer.from(key)).update(readFileSync(imput)).digest(encoding);
};

export default hmac; 