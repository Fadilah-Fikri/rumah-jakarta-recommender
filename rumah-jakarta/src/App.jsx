import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import PropertyDetail from './pages/PropertyDetail';
import ComparePage from './pages/ComparePage';
import CompareBar from './components/CompareBar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './hooks/UseAuth';
import AdminDashboard from './pages/AdminDashboard';
import PropertyForm from './pages/PropertyForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="relative min-h-screen bg-[#030712]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/properti/:id" element={<PropertyDetail />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/tambah" element={<PropertyForm />} />
            <Route path="/admin/edit/:id" element={<PropertyForm />} />
          </Routes>
          <CompareBar />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;