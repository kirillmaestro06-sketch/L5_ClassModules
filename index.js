import ExamGrade from './ExamGrade.js';

const grades = [
  new ExamGrade(9, 'Математика', true, false),
  new ExamGrade(3, 'Физика', false, true),
];

grades.forEach((grade) => grade.show());
