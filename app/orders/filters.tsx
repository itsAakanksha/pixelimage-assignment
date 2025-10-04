'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export function OrderFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const priority = searchParams.get('priority') || '';

  const handleChange = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    params.delete('page'); // Reset to first page when filtering
    router.push(`/orders?${params.toString()}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
      <input
        type="text"
        placeholder="Search..."
        defaultValue={search}
        className="input"
        onChange={(e) => handleChange('search', e.target.value)}
      />
      <select 
        value={status} 
        className="input  cursor-pointer" 
        onChange={(e) => handleChange('status', e.target.value)}
      >
        <option value="">All Status</option>
        <option value="OPEN">Open</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="CLOSED">Closed</option>
      </select>
      <select 
        value={priority} 
        className="input cursor-pointer" 
        onChange={(e) => handleChange('priority', e.target.value)}
      >
        <option value="">All Priority</option>
        <option value="LOW">Low</option>
        <option value="MED">Medium</option>
        <option value="HIGH">High</option>
      </select>
    </div>
  );
}