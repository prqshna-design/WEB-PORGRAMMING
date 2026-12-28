
import { readFile, writeFile } from 'node:fs/promises';

async function safeReadJSON(filename) {
  try {
    const content = await readFile(
      new URL(`../${filename}`, import.meta.url),
      'utf-8'
    );

    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error(`file not found: ${filename}`);
    }

    if (error instanceof SyntaxError) {
      throw new Error('invalid JSON (SyntaxError)');
    }

    throw error;
  }
}

async function main() {
  // Create a broken JSON file for testing.
  await writeFile(
    new URL('../broken.json', import.meta.url),
    '{ invalid JSON }',
    'utf-8'
  );

  const testFiles = [
    'students.json',
    'missing.json',
    'broken.json'
  ];

  for (const filename of testFiles) {
    try {
      const data = await safeReadJSON(filename);
      console.log(`${filename}  ok, ${data.length} items`);
    } catch (error) {
      console.log(`${filename}  failed: ${error.message}`);
    }
  }
}

main();
