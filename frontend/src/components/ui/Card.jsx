const Card = ({ children, className = '' }) => (
  <div
    className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 ${className}`}
  >
    {children}
  </div>
);

export default Card;
