import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import Budget from './pages/Budget'
import Analytics from './pages/Analytics'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/login"    element={<Login />}     />
        <Route path="/register" element={<Register />}  />
        <Route path="/expenses" element={<ProtectedRoute><Expenses /></ProtectedRoute>}  />
        <Route path="/budget"   element={<ProtectedRoute><Budget /></ProtectedRoute>}    />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}