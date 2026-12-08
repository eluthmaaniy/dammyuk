import fs from 'fs';
import path from 'path';

export function publicImage(fileName: string): string | null {
  const filePath = path.join(process.cwd(), 'public', fileName);
  if (!fs.existsSync(filePath)) return null;
  return `/${fileName}`;
}
