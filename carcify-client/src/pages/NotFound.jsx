import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-screen bg-car-gray flex items-center justify-center text-center px-4">
    <div>
      <p className="text-8xl font-bold text-primary mb-4">404</p>
      <h1 className="text-2xl font-bold text-car-text mb-2">Page Not Found</h1>
      <p className="text-car-muted mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  </div>
);

export default NotFound;
