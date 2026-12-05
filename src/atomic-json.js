import { mkdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

/**
 * Grava um objeto JSON de forma atômica (arquivo temporário + rename),
 * criando o diretório pai se necessário.
 */
export function writeJsonAtomic(filePath, data) {
  mkdirSync(dirname(filePath), { recursive: true });
  const temporary = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(temporary, JSON.stringify(data, null, 2), 'utf8');
  try {
    renameSync(temporary, filePath);
  } catch (error) {
    try { unlinkSync(temporary); } catch {}
    if (error?.code !== 'EEXIST' && error?.code !== 'EPERM') throw error;
  }
  return data;
}
