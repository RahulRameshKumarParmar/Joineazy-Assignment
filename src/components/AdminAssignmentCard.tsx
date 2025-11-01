import { useContext, useState } from 'react';
import ProgressBar from './ProgressBar';
import { DataContext } from '../context/DataContext';
import type { Assignment, User } from '../types';

function fmtDate(d: string) {
  try {
    return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return d;
  }
}

export default function AdminAssignmentCard({ assignment }: { assignment: Assignment }) {
  const { students, updateDriveLink } = useContext(DataContext);
  const [editing, setEditing] = useState(false);
  const [link, setLink] = useState<string>(assignment.driveLink);

  const assigned: User[] = assignment.assignedTo
    .map((id) => students.find((s) => s.id === id))
    .filter((x): x is User => Boolean(x));

  const total = assigned.length;
  const submittedCount = assigned.filter((s) => assignment.submissions?.[s.id]?.submitted).length;

  return (
    <div className="rounded-lg border bg-white p-4 space-y-4 hover:shadow-sm transition">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h4 className="font-semibold text-slate-900">{assignment.title}</h4>
          <p className="text-sm text-slate-600 mt-1">{assignment.description}</p>
          <div className="mt-2 text-sm text-slate-500">
            Due: <span className="text-slate-800">{fmtDate(assignment.dueDate)}</span>
          </div>
        </div>
        <div className="min-w-60">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
            <span>Progress</span>
            <span>{submittedCount}/{total}</span>
          </div>
          <ProgressBar value={submittedCount} max={Math.max(total, 1)} color="indigo" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm">
        <a className="text-indigo-600 hover:text-indigo-700" href={assignment.driveLink} target="_blank" rel="noreferrer">
          Open Drive link
        </a>
        <button
          className="text-slate-600 hover:text-slate-900 underline decoration-dotted"
          onClick={() => setEditing((v) => !v)}
        >
          {editing ? 'Cancel' : 'Edit link'}
        </button>
        <button
          className="text-slate-600 hover:text-slate-900"
          onClick={() => navigator.clipboard?.writeText(assignment.driveLink)}
        >
          Copy link
        </button>
      </div>

      {editing && (
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="flex-1 px-3 py-2 border rounded"
          />
          <button
            onClick={async () => {
              await updateDriveLink(assignment.id, link);
              setEditing(false);
            }}
            className="px-3 py-2 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700"
          >
            Save
          </button>
        </div>
      )}

      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-600">
              <th className="py-2 pr-2">Student</th>
              <th className="py-2 pr-2">Status</th>
              <th className="py-2 pr-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {assigned.map((s) => {
              const sub = assignment.submissions?.[s.id];
              const done = sub?.submitted;
              return (
                <tr key={s.id} className="border-t">
                  <td className="py-2 pr-2">{s.name}</td>
                  <td className="py-2 pr-2">
                    {done ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-50 text-green-700 border border-green-200">
                        Submitted
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        Not submitted
                      </span>
                    )}
                  </td>
                  <td className="py-2 pr-2 text-slate-500">
                    {done && sub?.submittedAt ? new Date(sub.submittedAt).toLocaleString() : '—'}
                  </td>
                </tr>
              );
            })}
            {assigned.length === 0 && (
              <tr>
                <td className="py-3 text-slate-500 italic" colSpan={3}>
                  No students assigned.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}