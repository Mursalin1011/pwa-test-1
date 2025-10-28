import { NextRequest, NextResponse } from 'next/server';
import { Student } from '../../../types/student';

// In-memory storage for demonstration
// In a real application, you would use a database
let students: Student[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    studentId: 'S001',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    studentId: 'S002',
    createdAt: new Date().toISOString(),
  },
];

// Configure for static export
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { message: 'Failed to fetch students' }, 
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the input
    if (!body.name || !body.email || !body.studentId) {
      return NextResponse.json(
        { message: 'Missing required fields' }, 
        { status: 400 }
      );
    }
    
    // Check if student ID already exists
    const existingStudent = students.find(s => s.studentId === body.studentId);
    if (existingStudent) {
      return NextResponse.json(
        { message: 'Student ID already exists' }, 
        { status: 409 }
      );
    }
    
    // Create new student
    const newStudent: Student = {
      id: Date.now().toString(),
      name: body.name,
      email: body.email,
      studentId: body.studentId,
      createdAt: new Date().toISOString(),
    };
    
    students.push(newStudent);
    
    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    console.error('Error creating student:', error);
    return NextResponse.json(
      { message: 'Failed to create student' }, 
      { status: 500 }
    );
  }
}