import React from 'react';

export default function TechnologyBadge({
  name,
  icon,
}: {
  name: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 rounded-md border border-black/15 bg-black/10 px-2.5 py-1">
      {icon}
      {name}
    </div>
  );
}
