'use client';

import { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Student } from '../types/student';
import StudentItem from './StudentItem';
import { useToastContext } from './ui/ToastProvider';

// Define the ref type
export interface StudentListRef {
  refresh: () => void;
}

const StudentList = forwardRef<StudentListRef, {}>((_, ref) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToastContext();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
      showToast('Error fetching students', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Remove the student from the local state
        setStudents(prevStudents => prevStudents.filter(student => student.id !== id));
        showToast('Student deleted successfully!', 'success');
      } else {
        const errorData = await response.json();
        showToast(`Error deleting student: ${errorData.message || errorData.error || 'Unknown error'}`, 'error');
      }
    } catch (error) {
      console.error('Error deleting student:', error);
      showToast('Error deleting student', 'error');
    }
  };

  const handleUpdate = async (id: string, data: { name: string; email: string; studentId: string }) => {
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        const updatedStudent = await response.json();
        // Update the student in the local state
        setStudents(prevStudents => 
          prevStudents.map(student => 
            student.id === id ? updatedStudent : student
          )
        );
        showToast('Student updated successfully!', 'success');
      } else {
        const errorData = await response.json();
        showToast(`Error updating student: ${errorData.message || errorData.error || 'Unknown error'}`, 'error');
      }
    } catch (error) {
      console.error('Error updating student:', error);
      showToast('Error updating student', 'error');
    }
  };

  // Expose the refresh method to the parent component
  useImperativeHandle(ref, () => ({
    refresh: fetchStudents
  }));

  if (loading) {
    return <div className="text-center py-4">Loading students...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 max-h-[600px] overflow-y-auto">
      {students.length === 0 ? (
        <p className="text-center text-gray-500">No students found</p>
      ) : (
        <ul className="space-y-3">
          {students.map((student) => (
            <StudentItem 
              key={student.id} 
              student={student} 
              onDelete={handleDelete} 
              onUpdate={handleUpdate}
            />
          ))}
        </ul>
      )}
    </div>
  );
});

StudentList.displayName = 'StudentList';

export default StudentList;