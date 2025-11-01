import { useContext, useMemo, useState } from 'react';
import { DataContext } from '../context/DataContext';
import StudentAssignmentCard from '../components/StudentAssignmentCard';
import ProgressBar from '../components/ProgressBar';
import EmptyState from '../components/EmptyStates';

type Filter = 'all' | 'submitted' | 'not-submitted' | 'due-soon';

function daysLeft(d: string) {
  const diff = new Date(d).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function StudentDashboard() {
  const { currentUser, getAssignmentsForStudent } = useContext(DataContext);
  if (!currentUser) return null;

  const items = getAssignmentsForStudent(currentUser.id);

  const stats = useMemo(() => {
    const total = items.length;
    const submitted = items.filter((a) => a.submissions?.[currentUser.id]?.submitted).length;
    const dueSoon = items.filter((a) => daysLeft(a.dueDate) <= 3 && !a.submissions?.[currentUser.id]?.submitted).length;
    return { total, submitted, dueSoon };
  }, [items, currentUser.id]);

  const [filter, setFilter] = useState<Filter>('all');
  const filtered = useMemo(() => {
    if (filter === 'submitted') return items.filter((a) => a.submissions?.[currentUser.id]?.submitted);
    if (filter === 'not-submitted') return items.filter((a) => !a.submissions?.[currentUser.id]?.submitted);
    if (filter === 'due-soon') return items.filter((a) => daysLeft(a.dueDate) <= 3 && !a.submissions?.[currentUser.id]?.submitted);
    return items;
  }, [items, currentUser.id, filter]);

  return (
    <div className="space-y-6">
      <section className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-900">Welcome, {currentUser.name.split(' ')[0]} 👋</h3>
            <p className="text-sm text-slate-600">
              {stats.submitted}/{stats.total} submitted • {stats.dueSoon} due soon
            </p>
          </div>
          <div className="min-w-[260px]">
            <ProgressBar value={stats.submitted} max={Math.max(stats.total, 1)} color="green" />
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'not-submitted', label: 'Not submitted' },
          { key: 'submitted', label: 'Submitted' },
          { key: 'due-soon', label: 'Due soon' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as Filter)}
            className={`px-3 py-1.5 rounded-lg text-sm border transition ${
              filter === f.key
                ? 'border-indigo-600 text-indigo-700 bg-indigo-50'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </section>

      <section className="grid gap-3">
        {filtered.length > 0 ? (
          filtered.map((a) => <StudentAssignmentCard key={a.id} assignment={a} studentId={currentUser.id} />)
        ) : (
          <EmptyState title="No assignments match your filter" subtitle="Try switching the filter or check back later." />
        )}
      </section>
    </div>
  );
}