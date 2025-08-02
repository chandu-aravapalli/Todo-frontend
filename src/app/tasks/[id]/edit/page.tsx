'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Task } from '@/types/task';
import { taskApi } from '@/lib/api';
import TaskForm from '@/components/TaskForm';
import { Loader2 } from 'lucide-react';

export default function EditTaskPage() {
  const params = useParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTask = async () => {
      try {
        setIsLoading(true);
        const tasks = await taskApi.getAll();
        const foundTask = tasks.find(t => t.id === params.id);
        
        if (!foundTask) {
          setError('Task not found');
          return;
        }
        
        setTask(foundTask);
      } catch (err: any) {
        setError('Failed to load task');
        console.error('Error loading task:', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      loadTask();
    }
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading task...</p>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Task Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The task you are looking for does not exist.'}</p>
          <button
            onClick={() => router.push('/')}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <TaskForm mode="edit" task={task} />
      </div>
    </div>
  );
} 