import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute'
import AuthPage from './pages/Auth'

// Placeholder pages (akan dibuat di step berikutnya)
const HomePage    = () => <div className="min-h-screen bg-[#030712] text-white p-8 font-mono text-emerald-400">Home — coming soon (Step 2)</div>
const DetailPage  = () => <div className="min-h-screen bg-[#030712] text-white p-8 font-mono text-emerald-400">Detail — coming soon (Step 5)</div>
const AdminPage   = () => <div className="min-h-screen bg-[#030712] text-white p-8 font-mono text-emerald-400">Admin — coming soon (Step 6)</div>

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Protected */}
          <Route path="/" element={
            <ProtectedRoute><HomePage /></ProtectedRoute>
          } />
          <Route path="/properti/:id" element={
            <ProtectedRoute><DetailPage /></ProtectedRoute>
          } />

          {/* Admin only */}
          <Route path="/admin" element={
            <AdminRoute><AdminPage /></AdminRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}