import crypto from "crypto";
import { PathLike, createReadStream, createWriteStream } from "fs";
import { pipeline } from "stream";

const cipher = (
    password: string,
    salt: string,
    size: 128 | 192 | 256,
    imput: PathLike,
    output: PathLike
) => {
    const cipher = crypto.createCipheriv(
        `aes-${size}-cbc`,
        crypto.scryptSync(password, salt, size / 8),
        new Uint8Array(16)
    );

    pipeline(
        createReadStream(imput),
        cipher,
        createWriteStream(output),
        (err) => {
            if (err) throw err;
        }
    );
}

export default cipher;