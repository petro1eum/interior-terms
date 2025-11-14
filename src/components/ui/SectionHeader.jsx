const getIconColorClass = (color) => {
  const colorMap = {
    blue: 'text-blue-500',
    yellow: 'text-yellow-500',
    green: 'text-green-500',
    orange: 'text-orange-500',
    red: 'text-red-500',
    purple: 'text-purple-500',
    indigo: 'text-indigo-500',
    gray: 'text-gray-500'
  };
  return colorMap[color] || 'text-blue-500';
};

export const SectionHeader = ({ icon: Icon, title, color = 'blue' }) => (
  <div className="flex items-center gap-3 mb-4">
    <Icon className={`w-5 h-5 ${getIconColorClass(color)}`} />
    <h3 className="text-xl font-bold">{title}</h3>
  </div>
); 