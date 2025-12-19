import * as crypto from 'crypto';
import { PathLike, readFileSync } from 'fs';

const hash = (
    algorithm: string,
    encoding: crypto.BinaryToTextEncoding,
    imput: PathLike
) => {
return crypto.createHash(algorithm).update(readFileSync(imput)).digest(encoding);
};

export default hash; 