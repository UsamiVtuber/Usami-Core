import { readFileSync } from 'node:fs';

export function readGlb(path) {
  const buf = readFileSync(path);
  if (buf.slice(0, 4).toString('ascii') !== 'glTF') throw new Error(path + ': não é GLB binário');
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'));
  const binLen = buf.readUInt32LE(12 + 8 + jsonLen);
  const bin = buf.slice(12 + 16 + jsonLen, 12 + 16 + jsonLen + binLen);
  return { json, bin };
}
