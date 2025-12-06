const variants = {
  primary:
    'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400',
  secondary:
    'border border-slate-200 text-slate-700 hover:border-slate-300 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-600',
  danger:
    'border border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 dark:border-rose-800 dark:bg-rose-900/30 dark:text-rose-100',
};

const Button = ({ children, variant = 'primary', className = '', ...props }) => (
  <button
    className={`rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
