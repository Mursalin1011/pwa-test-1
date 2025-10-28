import { NextRequest, NextResponse } from 'next/server';
import { Student } from '../../../../types/student';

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

// GET single student
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const student = students.find(s => s.id === id);
    
    if (!student) {
      return NextResponse.json(
        { message: 'Student not found' }, 
        { status: 404 }
      );
    }
    
    return NextResponse.json(student);
  } catch (error) {
    console.error('Error fetching student:', error);
    return NextResponse.json(
      { message: 'Failed to fetch student' }, 
      { status: 500 }
    );
  }
}

// PUT (update) student
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
      return NextResponse.json(
        { message: 'Student not found' }, 
        { status: 404 }
      );
    }
    
    // Validate the input
    if (!body.name || !body.email || !body.studentId) {
      return NextResponse.json(
        { message: 'Missing required fields' }, 
        { status: 400 }
      );
    }
    
    // Check if student ID already exists (for other students)
    const existingStudent = students.find(
      s => s.studentId === body.studentId && s.id !== id
    );
    if (existingStudent) {
      return NextResponse.json(
        { message: 'Student ID already exists' }, 
        { status: 409 }
      );
    }
    
    // Update student
    students[studentIndex] = {
      ...students[studentIndex],
      name: body.name,
      email: body.email,
      studentId: body.studentId,
    };
    
    return NextResponse.json(students[studentIndex]);
  } catch (error) {
    console.error('Error updating student:', error);
    return NextResponse.json(
      { message: 'Failed to update student' }, 
      { status: 500 }
    );
  }
}

// DELETE student
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    
    const studentIndex = students.findIndex(s => s.id === id);
    if (studentIndex === -1) {
      return NextResponse.json(
        { message: 'Student not found' }, 
        { status: 404 }
      );
    }
    
    const deletedStudent = students.splice(studentIndex, 1)[0];
    
    return NextResponse.json({ message: 'Student deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting student:', error);
    return NextResponse.json(
      { message: 'Failed to delete student' }, 
      { status: 500 }
    );
  }
}