
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-2xl mt-4 text-gray-600">Página no encontrada</p>
      <p className="mt-2 text-gray-500">Lo sentimos, la página que buscas no existe.</p>
      <Link 
        to="/"
        className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFoundPage;
