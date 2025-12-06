const EmptyState = ({ title = 'Nothing here yet', description = '' }) => (
  <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
    <p className="font-semibold text-slate-700 dark:text-gray-100">{title}</p>
    {description && <p className="mt-1 text-xs text-slate-500 dark:text-gray-400">{description}</p>}
  </div>
);

export default EmptyState;
