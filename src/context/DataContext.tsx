import React, { createContext, useEffect, useMemo, useState } from 'react';
import type { Assignment, CreateAssignmentPayload, DataContextValue, Submission, User } from '../types';

export const DataContext = createContext<DataContextValue>({} as DataContextValue);

const LS_USERS = 'je_users';
const LS_ASSIGNMENTS = 'je_assignments';
const LS_CURRENT_USER = 'je_current_user';

const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 9)}`;
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

function safeGet<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const seedUsers: User[] = [
  { id: 'stu-alice', name: 'Alice Johnson', role: 'student' },
  { id: 'stu-bob', name: 'Bob Lee', role: 'student' },
  { id: 'stu-cara', name: 'Cara Nguyen', role: 'student' },
  { id: 'adm-smith', name: 'Prof. Smith', role: 'admin' },
  { id: 'adm-park', name: 'Dr. Park', role: 'admin' },
];

function seedAssignments(): Assignment[] {
  const a1: Assignment = {
    id: 'as-react',
    title: 'Project 1: Responsive Landing Page',
    description: 'Build a responsive landing page with Tailwind + React components.',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(), // +7 days
    driveLink: 'https://drive.google.com/',
    createdBy: 'adm-smith',
    assignedTo: ['stu-alice', 'stu-bob'],
    submissions: {
      'stu-alice': { submitted: false, submittedAt: null },
      'stu-bob': { submitted: false, submittedAt: null },
    },
  };

  const a2: Assignment = {
    id: 'as-apis',
    title: 'Assignment: Mock API Integration',
    description: 'Simulate API calls and render loading states in React.',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(), // +3 days
    driveLink: 'https://drive.google.com/',
    createdBy: 'adm-park',
    assignedTo: ['stu-cara'],
    submissions: {
      'stu-cara': { submitted: false, submittedAt: null },
    },
  };

  return [a1, a2];
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    const u = safeGet<User[] | null>(LS_USERS, null);
    const a = safeGet<Assignment[] | null>(LS_ASSIGNMENTS, null);
    const cu = safeGet<User | null>(LS_CURRENT_USER, null);

    if (!u) localStorage.setItem(LS_USERS, JSON.stringify(seedUsers));
    if (!a) localStorage.setItem(LS_ASSIGNMENTS, JSON.stringify(seedAssignments()));

    setUsers(safeGet<User[]>(LS_USERS, seedUsers));
    setAssignments(safeGet<Assignment[]>(LS_ASSIGNMENTS, seedAssignments()));
    setCurrentUserState(cu);
    setBootstrapped(true);
  }, []);

  const students = useMemo(() => users.filter((u) => u.role === 'student'), [users]);
  const admins = useMemo(() => users.filter((u) => u.role === 'admin'), [users]);

  function persistAssignments(next: Assignment[]) {
    setAssignments(next);
    localStorage.setItem(LS_ASSIGNMENTS, JSON.stringify(next));
  }

  async function setCurrentUser(userId: string) {
    await delay();
    const u = users.find((x) => x.id === userId) || null;
    setCurrentUserState(u);
    localStorage.setItem(LS_CURRENT_USER, JSON.stringify(u));
    return u;
  }

  async function createAssignment(payload: CreateAssignmentPayload): Promise<Assignment> {
    await delay();
    const id = uid('as');
    const submissions: Record<string, Submission> = {};
    (payload.assignedTo || []).forEach((sid) => {
      submissions[sid] = { submitted: false, submittedAt: null };
    });
    const newAsg: Assignment = {
      id,
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate,
      driveLink: payload.driveLink,
      createdBy: payload.createdBy,
      assignedTo: payload.assignedTo,
      submissions,
    };
    const next = [newAsg, ...assignments];
    persistAssignments(next);
    return newAsg;
  }

  async function updateDriveLink(assignmentId: string, driveLink: string): Promise<void> {
    await delay();
    const next = assignments.map((a) => (a.id === assignmentId ? { ...a, driveLink } : a));
    persistAssignments(next);
  }

  async function markSubmission(assignmentId: string, studentId: string): Promise<void> {
    await delay();
    const next = assignments.map((a) => {
      if (a.id !== assignmentId) return a;
      const sub = a.submissions || {};
      const prev = sub[studentId] || { submitted: false, submittedAt: null };
      return {
        ...a,
        submissions: {
          ...sub,
          [studentId]: { ...prev, submitted: true, submittedAt: new Date().toISOString() },
        },
      };
    });
    persistAssignments(next);
  }

  function getAssignmentsForStudent(studentId: string): Assignment[] {
    return assignments
      .filter((a) => a.assignedTo.includes(studentId))
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }

  function getAssignmentsForAdmin(adminId: string): Assignment[] {
    return assignments
      .filter((a) => a.createdBy === adminId)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }

  const value: DataContextValue = {
    bootstrapped,
    users,
    students,
    admins,
    assignments,
    currentUser,
    setCurrentUser,
    createAssignment,
    updateDriveLink,
    markSubmission,
    getAssignmentsForStudent,
    getAssignmentsForAdmin,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}