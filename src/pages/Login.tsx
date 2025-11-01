import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import type { Role } from '../types';

export default function Login() {
  const { students, admins, setCurrentUser } = useContext(DataContext);
  const [role, setRole] = useState<Role>('student');
  const [userId, setUserId] = useState<string>('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname;

  const users = role === 'student' ? students : admins;

  useEffect(() => {
    setUserId(users[0]?.id ?? '');
  }, [role, students, admins]); // eslint-disable-line react-hooks/exhaustive-deps

  function onRoleChange(r: Role) {
    setRole(r);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!userId) return;
    const u = await setCurrentUser(userId);
    if (u?.role === 'student') navigate(from || '/student', { replace: true });
    else if (u?.role === 'admin') navigate(from || '/admin', { replace: true });
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <div className="rounded-lg border bg-white p-6 space-y-5">
        <h2 className="text-xl font-semibold text-slate-900">Switch user</h2>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onRoleChange('student')}
            className={`px-3 py-2 rounded border text-sm ${
              role === 'student' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => onRoleChange('admin')}
            className={`px-3 py-2 rounded border text-sm ${
              role === 'admin' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white'
            }`}
          >
            Admin
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-sm text-slate-600">Select {role}</label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <button className="w-full px-3 py-2 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}