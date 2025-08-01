// Home pageimport React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
          Welcome to Our Job Portal
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
          Find your dream job or manage listings as an admin. A modern MERN
          stack job board for both applicants and recruiters.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/apply"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Apply Now
          </Link>
          <Link
            to="/admin"
            className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
