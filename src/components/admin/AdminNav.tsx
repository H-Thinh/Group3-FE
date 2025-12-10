import { Link, useLocation } from 'react-router-dom';

function AdminNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-8">
          <Link
            to="/admin"
            className={`py-4 px-3 border-b-2 font-medium text-sm ${
              isActive('/admin')
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/admin/brands"
            className={`py-4 px-3 border-b-2 font-medium text-sm ${
              isActive('/admin/brands')
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Brands
          </Link>
          <Link
            to="/admin/categories"
            className={`py-4 px-3 border-b-2 font-medium text-sm ${
              isActive('/admin/categories')
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Categories
          </Link>
          <Link
            to="/admin/products"
            className={`py-4 px-3 border-b-2 font-medium text-sm ${
              isActive('/admin/products')
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Products
          </Link>
          <Link
            to="/admin/users"
            className={`py-4 px-3 border-b-2 font-medium text-sm ${
              isActive('/admin/users')
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Users
          </Link>
          <Link
            to="/"
            className="py-4 px-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm ml-auto"
          >
            ← Về trang chủ
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default AdminNav;
