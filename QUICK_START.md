# Quick Start Guide

## Bước 1: Khởi động Backend
```bash
cd be_THHT
npm start
```
Backend sẽ chạy tại: `http://localhost:3002`

## Bước 2: Khởi động Frontend
```bash
cd ecommerce-client1
npm start
```
Frontend sẽ chạy tại: `http://localhost:3000`

## Bước 3: Import dữ liệu mẫu

### 3.1. Import Brand
1. Truy cập: `http://localhost:3000/admin/brands`
2. Click **"Tạo File"** → Đợi thông báo thành công
3. Click **"Import Brands"** → Đợi import xong
4. Click **"Xóa File"** → Dọn dẹp

### 3.2. Import Category
1. Truy cập: `http://localhost:3000/admin/categories`
2. Làm tương tự như Brand

### 3.3. Import Product
1. Truy cập: `http://localhost:3000/admin/products`
2. Làm tương tự như Brand
3. Xem danh sách products vừa import ở bảng bên dưới

### 3.4. Import User (Optional)
1. Truy cập: `http://localhost:3000/admin/users`
2. Làm tương tự như Brand

## Bước 4: Test chức năng người dùng

### 4.1. Xem sản phẩm
1. Truy cập: `http://localhost:3000/`
2. Xem danh sách sản phẩm đã import

### 4.2. Thêm vào giỏ hàng
1. Click nút **"Thêm vào giỏ"** ở bất kỳ sản phẩm nào
2. Sẽ có alert "Đã thêm vào giỏ hàng!"

### 4.3. Xem giỏ hàng
1. Truy cập: `http://localhost:3000/cart`
2. Xem các sản phẩm trong giỏ
3. Tăng/giảm số lượng
4. Xóa sản phẩm khỏi giỏ

## Các URL quan trọng

### Frontend
- Trang chủ: `http://localhost:3000/`
- Admin Dashboard: `http://localhost:3000/admin`
- Giỏ hàng: `http://localhost:3000/cart`

### Backend API
- Products: `http://localhost:3002/api/product/list`
- Cart: `http://localhost:3002/api/cart/*`
- Order: `http://localhost:3002/api/order/*`

## Kiểm tra logs

### Backend logs
- Success: `be_THHT/success.log`
- Error: `be_THHT/error.log`

### RabbitMQ
- Kiểm tra RabbitMQ đang chạy: `http://localhost:15672`
- Default credentials: guest/guest

## Troubleshooting

### Lỗi "Network Error"
→ Backend chưa chạy hoặc sai port

### Lỗi "Đã thêm vào giỏ hàng"
→ Sản phẩm đã có trong giỏ, đây là behavior bình thường

### Không thấy products
→ Chưa import dữ liệu, làm theo Bước 3

### Import CSV không thành công
→ Kiểm tra RabbitMQ đã chạy chưa
→ Xem log trong `error.log`
