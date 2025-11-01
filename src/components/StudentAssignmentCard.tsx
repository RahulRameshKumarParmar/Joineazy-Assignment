import { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import ConfirmModal from './ConfirmModal';
import type { Assignment } from '../types';

function fmtDate(d: string) {
  try {
    return new Date(d).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return d;
  }
}

interface Props {
  assignment: Assignment;
  studentId: string;
}

export default function StudentAssignmentCard({ assignment, studentId }: Props) {
  const { markSubmission } = useContext(DataContext);
  const [open, setOpen] = useState(false);
  const sub = assignment.submissions?.[studentId];
  const submitted = !!sub?.submitted;

  return (
    <div className="rounded-lg border bg-white p-4 hover:shadow-sm transition">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h4 className="font-semibold text-slate-900">{assignment.title}</h4>
          <p className="text-sm text-slate-600 mt-1">{assignment.description}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-500">
              Due: <span className="text-slate-800">{fmtDate(assignment.dueDate)}</span>
            </span>
            <a
              href={assignment.driveLink}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:text-indigo-700"
            >
              Open Drive link
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {submitted ? (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-green-50 text-green-700 border border-green-200">
              ✓ Submitted
            </span>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="px-3 py-2 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700"
            >
              Yes, I have submitted
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm your submission"
        message="Once confirmed, your submission status will be marked as submitted."
        confirmText="Confirm submission"
        requireCheckbox
        checkboxLabel="I confirm I have uploaded my work to the Drive link."
        onConfirm={() => markSubmission(assignment.id, studentId)}
      />
    </div>
  );
}