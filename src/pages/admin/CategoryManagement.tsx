import { useState } from 'react';
import { categoryService } from '../../services/categoryService';
import AdminNav from '../../components/admin/AdminNav';

function CategoryManagement() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCreateFile = async () => {
    try {
      setLoading(true);
      const result = await categoryService.createFile();
      setMessage(result.message);
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategories = async () => {
    try {
      setLoading(true);
      const result = await categoryService.addCategories();
      setMessage(result.message);
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFile = async () => {
    try {
      setLoading(true);
      const result = await categoryService.deleteFile();
      setMessage(result.message);
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNav />
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Quản lý Category</h1>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Import Category từ CSV</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 mb-4">
                Bước 1: Tạo file categoryOut.csv từ category.csv qua RabbitMQ
              </p>
              <button
                onClick={handleCreateFile}
                disabled={loading}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
              >
                {loading ? 'Đang xử lý...' : 'Tạo File'}
              </button>
            </div>

            <div>
              <p className="text-gray-600 mb-4">
                Bước 2: Import categories từ categoryOut.csv vào database
              </p>
              <button
                onClick={handleAddCategories}
                disabled={loading}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
              >
                {loading ? 'Đang import...' : 'Import Categories'}
              </button>
            </div>

            <div>
              <p className="text-gray-600 mb-4">
                Bước 3: Xóa file categoryOut.csv sau khi hoàn tất
              </p>
              <button
                onClick={handleDeleteFile}
                disabled={loading}
                className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 disabled:bg-gray-400"
              >
                {loading ? 'Đang xóa...' : 'Xóa File'}
              </button>
            </div>
          </div>

          {message && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
              <p className="text-blue-800">{message}</p>
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}

export default CategoryManagement;
