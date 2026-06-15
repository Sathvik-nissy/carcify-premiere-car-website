/**
 * App.jsx — Root application component for Carcify.
 * Sets up AuthProvider context, React Router v6 routes, and the shared Layout (Navbar + main).
 * Public routes: / (landing), /login, /register. All others require JWT via ProtectedRoute.
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/shared/ProtectedRoute';
import Navbar from './components/layout/Navbar';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetails from './pages/CarDetails';
import Showrooms from './pages/Showrooms';
import Favorites from './pages/Favorites';
import MyRequests from './pages/MyRequests';
import MyRentals from './pages/MyRentals';
import NotFound from './pages/NotFound';

const Layout = ({ children }) => (
  <>
    <Navbar />
    <main className="min-h-screen">{children}</main>
  </>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes — no login required */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes — require JWT */}
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Layout><Home /></Layout>} />
            <Route path="/cars" element={<Layout><Cars /></Layout>} />
            <Route path="/cars/:id" element={<Layout><CarDetails /></Layout>} />
            <Route path="/showrooms" element={<Layout><Showrooms /></Layout>} />
            <Route path="/favorites" element={<Layout><Favorites /></Layout>} />
            <Route path="/my-requests" element={<Layout><MyRequests /></Layout>} />
            <Route path="/my-rentals" element={<Layout><MyRentals /></Layout>} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

