import { useState, useEffect } from 'react';
import { productService } from '../../services/productService';
import AdminNav from '../../components/admin/AdminNav';

interface Product {
  id: number;
  name_product: string;
  price: number;
  stock: number;
  image_product: string;
  describe: string;
}

function ProductManagement() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (error: any) {
      console.error('Lỗi load products:', error);
    }
  };

  const handleCreateFile = async () => {
    try {
      setLoading(true);
      const result = await productService.createFile();
      setMessage(result.message);
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProducts = async () => {
    try {
      setLoading(true);
      const result = await productService.addProducts();
      setMessage(result.message);
      await loadProducts();
    } catch (error: any) {
      setMessage('Lỗi: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFile = async () => {
    try {
      setLoading(true);
      const result = await productService.deleteFile();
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
        <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Quản lý Product</h1>

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Import Product từ CSV</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 mb-4">
                Bước 1: Tạo file productsOut.csv từ product.csv qua RabbitMQ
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
                Bước 2: Import products từ productsOut.csv vào database
              </p>
              <button
                onClick={handleAddProducts}
                disabled={loading}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
              >
                {loading ? 'Đang import...' : 'Import Products'}
              </button>
            </div>

            <div>
              <p className="text-gray-600 mb-4">
                Bước 3: Xóa file productsOut.csv sau khi hoàn tất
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

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Danh sách Products ({products.length})</h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tên</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giá</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tồn kho</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mô tả</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{product.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{product.name_product}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{product.price.toLocaleString()} đ</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{product.stock}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{product.describe?.substring(0, 50)}...</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default ProductManagement;
