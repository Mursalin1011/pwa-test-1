'use client';

import { useState } from 'react';
import { Student } from '../types/student';
import { useToastContext } from './ui/ToastProvider';

interface StudentItemProps {
  student: Student;
  onDelete: (id: string) => void;
  onUpdate: (id: string, data: { name: string; email: string; studentId: string }) => void;
}

export default function StudentItem({ student, onDelete, onUpdate }: StudentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: student.name,
    email: student.email,
    studentId: student.studentId,
  });
  const { showToast } = useToastContext();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      onDelete(student.id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await onUpdate(student.id, editData);
      setIsEditing(false);
      showToast('Student updated successfully!', 'success');
    } catch (error) {
      showToast('Error updating student', 'error');
    }
  };

  const handleCancel = () => {
    setEditData({
      name: student.name,
      email: student.email,
      studentId: student.studentId,
    });
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <li className="border-b border-gray-200 py-3 last:border-b-0">
      {isEditing ? (
        <div className="p-2 bg-blue-50 rounded">
          <div className="mb-2">
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleChange}
              className="w-full px-2 py-1 border border-gray-300 rounded mb-1"
              placeholder="Name"
            />
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleChange}
              className="w-full px-2 py-1 border border-gray-300 rounded mb-1"
              placeholder="Email"
            />
            <input
              type="text"
              name="studentId"
              value={editData.studentId}
              onChange={handleChange}
              className="w-full px-2 py-1 border border-gray-300 rounded"
              placeholder="Student ID"
            />
          </div>
          <div className="flex space-x-2">
            <button 
              className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-sm"
              onClick={handleSave}
            >
              Save
            </button>
            <button 
              className="bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 rounded text-sm"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-medium">{student.name}</h3>
            <p className="text-sm text-gray-600">{student.email}</p>
            <p className="text-sm text-gray-600">ID: {student.studentId}</p>
          </div>
          <div className="flex space-x-2">
            <button 
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
              onClick={handleEdit}
            >
              Edit
            </button>
            <button 
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}