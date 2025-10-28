'use client';

import { useState } from 'react';
import { Student } from '../types/student';
import { useToastContext } from './ui/ToastProvider';

interface StudentFormProps {
  onStudentAdded?: () => void; // Callback to refresh the student list
}

export default function StudentForm({ onStudentAdded }: StudentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
  });
  const [loading, setLoading] = useState(false);
  const { showToast } = useToastContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ name: '', email: '', studentId: '' });
        showToast('Student added successfully!', 'success');
        if (onStudentAdded) {
          onStudentAdded(); // Trigger refresh of student list
        }
      } else {
        const errorData = await response.json();
        showToast(`Error adding student: ${errorData.error || 'Unknown error'}`, 'error');
      }
    } catch (error) {
      console.error('Error:', error);
      showToast('Error adding student', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-4">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
          Student ID
        </label>
        <input
          type="text"
          id="studentId"
          name="studentId"
          value={formData.studentId}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
          loading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {loading ? 'Adding...' : 'Add Student'}
      </button>
    </form>
  );
}