const mongoose = require('mongoose');

const mongoURI = 'mongodb://localhost:27017/studentDB';

const students = [
  { name: 'Alice', age: 22, course: 'Computer Science' },
  { name: 'Bob', age: 23, course: 'Mathematics' },
  { name: 'Charlie', age: 21, course: 'Physics' },
  { name: 'Diana', age: 25, course: 'Chemistry' },
  { name: 'Ethan', age: 20, course: 'Biology' }
];

// Insert multiple documents
Student.insertMany(students)
  .then(() => console.log('🎉 Multiple student records inserted'))
  .catch((err) => console.error('❌ Insert failed:', err)); 