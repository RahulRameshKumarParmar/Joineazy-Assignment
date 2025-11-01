export type Role = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Submission {
  submitted: boolean;
  submittedAt: string | null;
}

export interface Assignment {
  id: string;
  title: string;
  description?: string;
  dueDate: string; // ISO string or YYYY-MM-DD
  driveLink: string;
  createdBy: User['id'];
  assignedTo: User['id'][];
  submissions: Record<User['id'], Submission>;
}

export interface CreateAssignmentPayload {
  title: string;
  description?: string;
  dueDate: string;
  driveLink: string;
  assignedTo: string[];
  createdBy: string;
}

export interface DataContextValue {
  bootstrapped: boolean;
  users: User[];
  students: User[];
  admins: User[];
  assignments: Assignment[];
  currentUser: User | null;
  setCurrentUser: (userId: string) => Promise<User | null>;
  createAssignment: (payload: CreateAssignmentPayload) => Promise<Assignment>;
  updateDriveLink: (assignmentId: string, driveLink: string) => Promise<void>;
  markSubmission: (assignmentId: string, studentId: string) => Promise<void>;
  getAssignmentsForStudent: (studentId: string) => Assignment[];
  getAssignmentsForAdmin: (adminId: string) => Assignment[];
}