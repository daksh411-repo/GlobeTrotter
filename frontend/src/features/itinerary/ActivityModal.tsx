import React, { useState } from 'react';
import type { ActivityBase } from '../../types/activity';

interface ActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (activity: ActivityBase) => Promise<void>;
  initialDate: string;
  orderIndex: number;
}

export default function ActivityModal({ isOpen, onClose, onSubmit, initialDate, orderIndex }: ActivityModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Sightseeing');
  const [date, setDate] = useState(initialDate);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:00');
  const [estimatedCost, setEstimatedCost] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Calculate duration in minutes (simplified)
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    let duration = (endH * 60 + endM) - (startH * 60 + startM);
    if (duration < 0) duration += 24 * 60; // handle next day roughly

    try {
      await onSubmit({
        name,
        category,
        date,
        start_time: startTime + ":00",
        end_time: endTime + ":00",
        duration_minutes: duration,
        estimated_cost: estimatedCost,
        currency: 'USD',
        order_index: orderIndex
      });
      
      // Reset form
      setName('');
      setCategory('Sightseeing');
      setStartTime('10:00');
      setEndTime('12:00');
      setEstimatedCost(0);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-surface-container-lowest rounded-xl shadow-xl w-full max-w-[448px] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low">
          <h2 className="font-headline-sm text-primary">Add Activity</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-error transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-on-surface mb-1">Activity Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
              placeholder="e.g., Louvre Museum"
              required 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1">Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary"
              >
                <option value="Sightseeing">Sightseeing</option>
                <option value="Food">Food</option>
                <option value="Transit">Transit</option>
                <option value="Accommodation">Accommodation</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1">Date</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                required 
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1">Start Time</label>
              <input 
                type="time" 
                value={startTime} 
                onChange={(e) => setStartTime(e.target.value)} 
                className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                required 
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1">End Time</label>
              <input 
                type="time" 
                value={endTime} 
                onChange={(e) => setEndTime(e.target.value)} 
                className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
                required 
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-on-surface mb-1">Estimated Cost (USD)</label>
            <input 
              type="number" 
              value={estimatedCost} 
              onChange={(e) => setEstimatedCost(Number(e.target.value))} 
              className="w-full p-2 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-secondary" 
              min="0"
              step="0.01"
              required 
            />
          </div>
          
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-on-surface-variant hover:bg-surface-variant rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-secondary text-on-secondary rounded-lg font-semibold hover:bg-secondary-container transition-colors disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
