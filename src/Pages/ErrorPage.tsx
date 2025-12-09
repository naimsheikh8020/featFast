import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-red-100 text-red-600">
            <AlertTriangle size={36} />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
        <p className="text-sm text-gray-500 mt-2">
          Sorry, the page you are looking for doesn’t exist or has been moved.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5
                       rounded-lg bg-gray-900 text-white font-medium
                       hover:bg-gray-800 transition"
          >
            Go to Dashboard
          </Link>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Error code: 404
        </p>
      </div>
    </div>
  );
};

export default ErrorPage;
