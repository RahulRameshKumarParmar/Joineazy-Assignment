import { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';

export default function AdminCreateAssignment() {
  const { students, currentUser, createAssignment } = useContext(DataContext);
  const [title, setTitle] = useState<string>('');
  const [desc, setDesc] = useState<string>('');
  const [due, setDue] = useState<string>('');
  const [link, setLink] = useState<string>('https://drive.google.com/');
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState<boolean>(false);
  const [ok, setOk] = useState<boolean>(false);

  const allChecked = selected.length === students.length && students.length > 0;

  function toggleStudent(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleAll() {
    setSelected((prev) => (allChecked ? [] : students.map((s) => s.id)));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title || !due || !link || selected.length === 0 || !currentUser) return;
    setBusy(true);
    await createAssignment({
      title,
      description: desc,
      dueDate: due,
      driveLink: link,
      assignedTo: selected,
      createdBy: currentUser.id,
    });
    setBusy(false);
    setOk(true);
    setTitle('');
    setDesc('');
    setDue('');
    setLink('https://drive.google.com/');
    setSelected([]);
    setTimeout(() => setOk(false), 1500);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border bg-white p-4 space-y-4">
      <h3 className="font-semibold text-slate-900">Create new assignment</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-sm text-slate-600">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full px-3 py-2 border rounded"
            placeholder="Assignment title"
            required
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm text-slate-600">Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="mt-1 w-full px-3 py-2 border rounded"
            rows={3}
            placeholder="Optional details"
          />
        </div>
        <div>
          <label className="text-sm text-slate-600">Due date</label>
          <input
            type="date"
            value={due}
            onChange={(e) => setDue(e.target.value)}
            className="mt-1 w-full px-3 py-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="text-sm text-slate-600">Drive link</label>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="mt-1 w-full px-3 py-2 border rounded"
            placeholder="https://drive.google.com/..."
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm text-slate-600">Assign to students</label>
          <button type="button" onClick={toggleAll} className="text-xs text-indigo-600 hover:text-indigo-700">
            {allChecked ? 'Clear all' : 'Select all'}
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {students.map((s) => (
            <label key={s.id} className="flex items-center gap-2 px-3 py-2 border rounded cursor-pointer">
              <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggleStudent(s.id)} />
              <span className="text-sm">{s.name}</span>
            </label>
          ))}
          {students.length === 0 && <div className="text-sm text-slate-500">No students.</div>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          disabled={busy || !title || !due || !link || selected.length === 0}
          className={`px-3 py-2 rounded text-white text-sm ${
            busy || !title || !due || !link || selected.length === 0
              ? 'bg-indigo-300'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {busy ? 'Creating...' : 'Create assignment'}
        </button>
        {ok && <span className="text-sm text-green-700">Created!</span>}
      </div>
    </form>
  );
}