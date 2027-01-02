import type { Task } from '../types/task'

export const sampleTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Pay phone bill',
    description: '',
    category: 'Finance',
    priority: 'high',
    status: 'todo',
    dueDate: '2099-01-10',
  },
  {
    id: 'task-2',
    title: 'Call a friend',
    description: '',
    category: 'Personal',
    priority: 'low',
    status: 'done',
    dueDate: '2099-01-12',
  },
]
