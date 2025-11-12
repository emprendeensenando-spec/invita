
import React from 'react';
import Sidebar from '../components/admin/Sidebar';
import Dashboard from '../components/admin/Dashboard';

const AdminPage: React.FC = () => {
    return (
        <div className="bg-gray-100 min-h-screen flex">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <Dashboard />
            </main>
        </div>
    );
};

export default AdminPage;