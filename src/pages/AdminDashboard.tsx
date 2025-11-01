import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import AdminCreateAssignment from '../components/AdminCreateAssignment';
import AdminAssignmentCard from '../components/AdminAssignmentCard';

export default function AdminDashboard() {
  const { currentUser, getAssignmentsForAdmin } = useContext(DataContext);

  if (!currentUser) return null;

  const items = getAssignmentsForAdmin(currentUser.id);

  return (
    <div className="space-y-6">
      <AdminCreateAssignment />
      <section className="space-y-3">
        <h3 className="font-semibold text-slate-900">Your assignments</h3>
        <div className="grid gap-3">
          {items.map((a) => (
            <AdminAssignmentCard key={a.id} assignment={a} />
          ))}
          {items.length === 0 && (
            <div className="rounded-lg border bg-white p-4 text-sm text-slate-600">
              You have not created any assignments yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}