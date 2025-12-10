import { Route, Routes } from 'react-router-dom';
import AdminDashboard from '../pages/admin/AdminDashboard';
import BrandManagement from '../pages/admin/BrandManagement';
import CategoryManagement from '../pages/admin/CategoryManagement';
import ProductManagement from '../pages/admin/ProductManagement';
import UserManagement from '../pages/admin/UserManagement';

function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AdminDashboard />} />
      <Route path="/brands" element={<BrandManagement />} />
      <Route path="/categories" element={<CategoryManagement />} />
      <Route path="/products" element={<ProductManagement />} />
      <Route path="/users" element={<UserManagement />} />
    </Routes>
  );
}

export default AdminRoutes;
