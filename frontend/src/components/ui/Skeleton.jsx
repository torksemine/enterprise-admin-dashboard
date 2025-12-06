const Skeleton = ({ width = '100%', height = '1rem', rounded = 'md', className = '' }) => {
  const roundedClass =
    rounded === 'full' ? 'rounded-full' : rounded === 'lg' ? 'rounded-lg' : 'rounded-md';

  return (
    <div
      className={`relative overflow-hidden bg-slate-200/80 dark:bg-gray-700 ${roundedClass} ${className}`}
      style={{ width, height }}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/10" />
    </div>
  );
};

export default Skeleton;
