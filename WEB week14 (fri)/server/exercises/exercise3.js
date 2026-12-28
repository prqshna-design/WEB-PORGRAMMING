
import { readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const folderPath = fileURLToPath(new URL('../', import.meta.url));

async function listFiles() {
  try {
    const entries = await readdir(folderPath);

    console.log('FILES IN SERVER FOLDER');
    console.log('------------------------------');

    for (const entry of entries) {
      const filePath = join(folderPath, entry);
      const details = await stat(filePath);

      if (details.isFile()) {
        console.log(`${entry}: ${details.size} bytes`);
      }
    }
  } catch (error) {
    console.error('Could not list files:', error.message);
  }
}

listFiles();
