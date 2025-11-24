import { Link } from 'react-router';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center p-4">
      <h1 className="text-9xl font-bold text-slate-700">404</h1>
      <p className="text-2xl font-semibold mt-4 mb-8 text-white">Wild Pokemon not found!</p>
      <Link to="/" className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
        Return to Base
      </Link>
    </div>
  );
};

export default NotFound;