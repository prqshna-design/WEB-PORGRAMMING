
import { readFile, writeFile } from 'node:fs/promises';
import { gradeStudents } from './grade-utils.js';

const studentsPath = new URL('./students.json', import.meta.url);
const gradesPath = new URL('./grades.json', import.meta.url);

async function main() {
  try {
    const content = await readFile(studentsPath, 'utf-8');
    const students = JSON.parse(content);

    const results = gradeStudents(students);
    const validResults = results.filter(
      (student) => student.average !== null
    );

    await writeFile(
      gradesPath,
      JSON.stringify(results, null, 2),
      'utf-8'
    );

    console.log('\nSTUDENT GRADE RESULTS');
    console.log('------------------------------');

    results.forEach((student) => {
      if (student.average === null) {
        console.log(`${student.name}: Invalid scores`);
      } else {
        console.log(
          `${student.name}: Average ${student.average}, Grade ${student.grade}`
        );
      }
    });

    const classAverage = validResults.length
      ? validResults.reduce((sum, student) => sum + student.average, 0) /
        validResults.length
      : 0;

    const passing = validResults.filter(
      (student) => student.grade !== 'F'
    ).length;

    console.log('------------------------------');
    console.log(`Class average: ${classAverage.toFixed(2)}`);
    console.log(`Passing students: ${passing}`);
    console.log(`Total students: ${students.length}`);
    console.log('\nReport saved to grades.json');
  } catch (error) {
    console.error('Could not generate grade report:', error.message);
  }
}

main();
