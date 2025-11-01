import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DataContext } from '../context/DataContext';

export default function Navbar() {
  const { currentUser } = useContext(DataContext);
  const location = useLocation();
  const onAdmin = location.pathname.startsWith('/admin');
  const onStudent = location.pathname.startsWith('/student');

  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-indigo-600 text-white font-bold">Jz</span>
          <span className="font-semibold text-slate-800">Joineazy • Assignments</span>
        </Link>

        <nav className="hidden md:flex items-center gap-4">
          <Link className={`text-sm ${onStudent ? 'text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-900'}`} to="/student">Student</Link>
          <Link className={`text-sm ${onAdmin ? 'text-indigo-700 font-medium' : 'text-slate-600 hover:text-slate-900'}`} to="/admin">Admin</Link>
        </nav>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <>
              <span className="text-sm text-slate-600">
                Hi, <span className="font-medium text-slate-900">{currentUser.name}</span>
              </span>
              <span className="px-2 py-1 text-xs rounded-full bg-slate-100 border text-slate-700 capitalize">
                {currentUser.role}
              </span>
              <Link to="/login" className="text-sm text-indigo-600 hover:text-indigo-700">Switch user</Link>
            </>
          ) : (
            <Link to="/login" className="text-sm text-indigo-600 hover:text-indigo-700">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}