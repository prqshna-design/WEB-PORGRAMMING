
export function isValidScore(score) {
  return Number.isFinite(score) && score >= 0 && score <= 100;
}

export function calculateGrade(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

export function gradeStudents(students) {
  return students.map((student) => {
    const valid =
      Array.isArray(student.scores) &&
      student.scores.length === 3 &&
      student.scores.every(isValidScore);

    if (!valid) {
      return {
        ...student,
        average: null,
        grade: 'Invalid'
      };
    }

    const average =
      student.scores.reduce((total, score) => total + score, 0) / 3;

    return {
      ...student,
      average: Number(average.toFixed(1)),
      grade: calculateGrade(average)
    };
  });
}
