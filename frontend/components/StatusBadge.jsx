const STATUS_COLORS = {
  'Pre Production': 'bg-yellow-800 text-yellow-200',
  'Shooting': 'bg-orange-600 text-white',
  'Post Production': 'bg-purple-700 text-purple-100',
  'Ready To Release': 'bg-green-700 text-green-100',
  'Released': 'bg-red-700 text-red-100',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`text-xs font-semibold px-2 py-1 rounded uppercase tracking-wide
        ${STATUS_COLORS[status] || 'bg-gray-700 text-gray-300'}`}
    >
      {status}
    </span>
  );
}
