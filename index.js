import ExamGrade from './ExamGrade.js';

const grades = [
  new ExamGrade(9, 'Математика', true, false),
  new ExamGrade(3, 'Физика', false, true),
];

for (const grade of grades) {
  grade.show();
}
