'use client';

import { Task, TASK_COLORS } from '@/types/task';
import { Check, Edit, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggleComplete, onDelete }: TaskCardProps) {
  const router = useRouter();
  const colorConfig = TASK_COLORS.find(c => c.value === task.color) || TASK_COLORS[0];

  const handleEdit = () => {
    router.push(`/tasks/${task.id}/edit`);
  };

  const handleToggle = () => {
    onToggleComplete(task.id, !task.completed);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${colorConfig.className} border-l-4`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={handleToggle}
            className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              task.completed
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-green-400'
            }`}
          >
            {task.completed && <Check size={12} />}
          </button>
          
          <div className="flex-1 min-w-0">
            <h3 
              className={`text-lg font-medium ${
                task.completed ? 'line-through text-gray-500' : 'text-gray-900'
              }`}
            >
              {task.title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <div className={`w-3 h-3 rounded-full ${colorConfig.className}`} />
              <span className="text-sm text-gray-500 capitalize">{task.color}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={handleEdit}
            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
            title="Edit task"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
} 