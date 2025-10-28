'use client';

import { useRef } from 'react';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';

export default function Home() {
  const studentListRef = useRef<{ refresh: () => void }>(null);

  const handleStudentAdded = () => {
    // Refresh the student list after adding a new student
    studentListRef.current?.refresh();
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Student Management System</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Add New Student</h2>
          <StudentForm onStudentAdded={handleStudentAdded} />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Student List</h2>
          <StudentList ref={studentListRef} />
        </div>
      </div>
    </div>
  );
}