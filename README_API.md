# Hướng dẫn sử dụng Frontend E-commerce

## Cấu trúc dự án

```
src/
├── services/          # API services
│   ├── api.ts        # Axios instance
│   ├── brandService.ts
│   ├── categoryService.ts
│   ├── productService.ts
│   ├── userService.ts
│   ├── cartService.ts
│   └── orderService.ts
├── pages/
│   ├── admin/        # Trang quản trị
│   │   ├── AdminDashboard.tsx
│   │   ├── BrandManagement.tsx
│   │   ├── CategoryManagement.tsx
│   │   ├── ProductManagement.tsx
│   │   └── UserManagement.tsx
│   ├── home/         # Trang chủ
│   ├── cart/         # Giỏ hàng
│   └── ...
└── routes/
    ├── MainRoutes.tsx
    └── AdminRoutes.tsx
```

## Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
cd ecommerce-client1
npm install
```

### 2. Cấu hình API
File `src/services/api.ts` đã được cấu hình sẵn:
- Base URL: `http://localhost:3002/api`
- Credentials: enabled

### 3. Chạy ứng dụng
```bash
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## Các trang chính

### Trang người dùng
- **Trang chủ**: `/` - Hiển thị danh sách sản phẩm
- **Giỏ hàng**: `/cart` - Quản lý giỏ hàng
- **Chi tiết sản phẩm**: `/detail` - Xem chi tiết sản phẩm
- **Thanh toán**: `/payment/*` - Quy trình thanh toán

### Trang Admin
- **Dashboard**: `/admin` - Tổng quan quản trị
- **Quản lý Brand**: `/admin/brands`
- **Quản lý Category**: `/admin/categories`
- **Quản lý Product**: `/admin/products`
- **Quản lý User**: `/admin/users`

## Quy trình import dữ liệu (Admin)

### 1. Import Brand
1. Truy cập `/admin/brands`
2. Click "Tạo File" - Tạo brandOut.csv từ brand.csv qua RabbitMQ
3. Click "Import Brands" - Import vào database
4. Click "Xóa File" - Dọn dẹp file tạm

### 2. Import Category
1. Truy cập `/admin/categories`
2. Làm tương tự như Brand

### 3. Import Product
1. **Lưu ý**: Phải import Brand và Category trước
2. Truy cập `/admin/products`
3. Làm tương tự như Brand
4. Xem danh sách products đã import ở bảng bên dưới

### 4. Import User
1. Truy cập `/admin/users`
2. Làm tương tự như Brand
3. **Lưu ý validation**:
   - Username: 4-20 ký tự, bắt đầu bằng chữ cái
   - Password: Min 8 ký tự, có chữ hoa, thường, số và ký tự đặc biệt

## API Services

### Product Service
```typescript
import { productService } from './services/productService';

// Lấy danh sách products
const products = await productService.getProducts();

// Tạo file CSV qua RabbitMQ
await productService.createFile();

// Import products từ CSV
await productService.addProducts();

// Xóa file CSV
await productService.deleteFile();
```

### Cart Service
```typescript
import { cartService } from './services/cartService';

// Tạo giỏ hàng
await cartService.createCart(userId);

// Thêm sản phẩm vào giỏ
await cartService.addToCart(userId, { productId: quantity });

// Lấy giỏ hàng
await cartService.getCarts(cartId, userId);

// Cập nhật số lượng
await cartService.updateCart(cartId, { productId: newQuantity });

// Xóa sản phẩm khỏi giỏ
await cartService.deleteCartItem(cartId, productId);
```

### Order Service
```typescript
import { orderService } from './services/orderService';

// Tạo đơn hàng
await orderService.createOrder(
  userId,
  totalAmount,
  'pending',
  'unpaid',
  [
    { product_id: 1, quantity: 2, price: 100 },
    { product_id: 2, quantity: 1, price: 200 }
  ]
);
```

## Redux Store

### Cart Slice
```typescript
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, clearCart } from './slices/cartSlice';

// Lấy giỏ hàng từ Redux
const items = useSelector((state: RootState) => state.cart.items);

// Thêm sản phẩm
dispatch(addToCart(productId));

// Xóa sản phẩm
dispatch(removeFromCart(productId));

// Xóa toàn bộ giỏ hàng
dispatch(clearCart());
```

## Lưu ý

1. **Backend phải chạy trước**: Đảm bảo backend đang chạy tại `http://localhost:3002`
2. **RabbitMQ**: Phải có RabbitMQ chạy để import CSV
3. **CORS**: Backend đã cấu hình CORS cho `http://localhost:3000`
4. **User ID**: Hiện tại hardcode userId = 1, cần implement authentication sau

## Troubleshooting

### Lỗi kết nối API
- Kiểm tra backend có đang chạy không
- Kiểm tra URL trong `src/services/api.ts`

### Lỗi CORS
- Kiểm tra backend đã cấu hình CORS chưa
- Kiểm tra port frontend (phải là 3000)

### Lỗi import CSV
- Kiểm tra RabbitMQ đã chạy chưa
- Kiểm tra file CSV có đúng format không
- Xem log trong `success.log` và `error.log` ở backend
