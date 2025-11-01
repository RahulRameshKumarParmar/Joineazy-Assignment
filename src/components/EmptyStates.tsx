import React from 'react';

export default function EmptyState({
  title = 'Nothing here yet',
  subtitle = 'Check back later or adjust your filters.',
  action,
  icon,
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="card p-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
        {icon ?? <span className="text-xl">📭</span>}
      </div>
      <h4 className="text-base font-semibold">{title}</h4>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}