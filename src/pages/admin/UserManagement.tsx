import { useState } from 'react';
import { userService } from '../../services/userService';
import AdminNav from '../../components/admin/AdminNav';

function UserManagement() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCreateFile = async () => {
    try {
      setLoading(true);
      const result = await userService.createFile();
      setMessage(result.message);
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUsers = async () => {
    try {
      setLoading(true);
      const result = await userService.addUsers();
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
      const result = await userService.deleteFile();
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
        <h1 className="text-3xl font-bold mb-8">Quản lý User</h1>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Import User từ CSV</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 mb-4">
                Bước 1: Tạo file userOut.csv từ user.csv qua RabbitMQ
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
                Bước 2: Import users từ userOut.csv vào database
              </p>
              <button
                onClick={handleAddUsers}
                disabled={loading}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
              >
                {loading ? 'Đang import...' : 'Import Users'}
              </button>
            </div>

            <div>
              <p className="text-gray-600 mb-4">
                Bước 3: Xóa file userOut.csv sau khi hoàn tất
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

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <h3 className="font-semibold text-yellow-800 mb-2">Lưu ý về validation:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Username: 4-20 ký tự, bắt đầu bằng chữ cái</li>
              <li>• Password: Min 8 ký tự, có chữ hoa, thường, số và ký tự đặc biệt (@$!%*?&)</li>
              <li>• Email: Phải hợp lệ và unique</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default UserManagement;
