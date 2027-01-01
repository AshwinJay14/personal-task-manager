import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { CreateTaskPage } from './pages/CreateTaskPage'
import { EditTaskPage } from './pages/EditTaskPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TaskDetailPage } from './pages/TaskDetailPage'
import { TaskListPage } from './pages/TaskListPage'

function App() {
  return (
    // false makes a page change happen at the same time as a store change. Without
    // it, ProtectedRoute would replace the message shown after logging out.
    <HashRouter useTransitions={false}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="tasks" element={<TaskListPage />} />
            <Route path="tasks/new" element={<CreateTaskPage />} />
            <Route path="tasks/:taskId" element={<TaskDetailPage />} />
            <Route path="tasks/:taskId/edit" element={<EditTaskPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
