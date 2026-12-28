
import { readFileSync, readFile } from 'node:fs';

const studentsPath = new URL('../students.json', import.meta.url);

// 1. Synchronous reading
const syncData = readFileSync(studentsPath, 'utf-8');
const syncStudents = JSON.parse(syncData);

console.log(`1. Sync read finished: ${syncStudents.length} students`);

// 2. Asynchronous reading
readFile(studentsPath, 'utf-8', (error, data) => {
  if (error) {
    console.error('Async read error:', error.message);
    return;
  }

  const asyncStudents = JSON.parse(data);

  console.log(
    `3. Async read finished: ${asyncStudents[0].name} is first`
  );
});

console.log('2. This line ran while the async read was still going');
