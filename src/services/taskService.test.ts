import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task, TaskFormValues } from '../types/task'

const tasks: Task[] = [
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

const newValues: TaskFormValues = {
  title: 'Book dentist',
  description: 'Ask for a morning slot.',
  category: 'Health',
  priority: 'medium',
  status: 'todo',
  dueDate: '2099-02-01',
}

const fetchMock = vi.fn<typeof fetch>()
let service: typeof import('./taskService')

describe('taskService', () => {
  beforeEach(async () => {
    // The service keeps saved tasks in memory, so each test loads a new copy.
    vi.resetModules()
    service = await import('./taskService')
    fetchMock.mockReset()
    fetchMock.mockImplementation(async () => Response.json(tasks))
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads the tasks from the JSON file only once', async () => {
    expect(await service.getTasks()).toEqual(tasks)
    await service.getTasks()

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('throws when the file cannot be loaded, then works on a retry', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }))

    await expect(service.getTasks()).rejects.toThrow('status 404')
    expect(await service.getTasks()).toEqual(tasks)
  })

  it('creates a task with its own id', async () => {
    const created = await service.createTask(newValues)

    expect(created).toEqual({ ...newValues, id: expect.any(String) })
    expect(await service.getTasks()).toEqual([...tasks, created])
  })

  it('updates only the chosen task', async () => {
    await service.updateTask('task-1', newValues)

    expect(await service.getTasks()).toEqual([{ id: 'task-1', ...newValues }, tasks[1]])
  })

  it('deletes only the chosen task', async () => {
    await service.deleteTask('task-1')

    expect(await service.getTasks()).toEqual([tasks[1]])
  })

  it('throws when the task to update or delete does not exist', async () => {
    await expect(service.updateTask('missing', newValues)).rejects.toThrow('does not exist')
    await expect(service.deleteTask('missing')).rejects.toThrow('does not exist')
  })
})
