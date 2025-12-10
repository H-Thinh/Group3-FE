import { Link } from 'react-router-dom';
import AdminNav from '../../components/admin/AdminNav';

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNav />
      <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/admin/brands"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">Quản lý Brand</h2>
            <p className="text-gray-600">Tạo và import brands từ CSV</p>
          </Link>

          <Link
            to="/admin/categories"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">Quản lý Category</h2>
            <p className="text-gray-600">Tạo và import categories từ CSV</p>
          </Link>

          <Link
            to="/admin/products"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">Quản lý Product</h2>
            <p className="text-gray-600">Tạo và import products từ CSV</p>
          </Link>

          <Link
            to="/admin/users"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">Quản lý User</h2>
            <p className="text-gray-600">Tạo và import users từ CSV</p>
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
}

export default AdminDashboard;
