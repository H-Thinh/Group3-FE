# Demo Flow - Hướng dẫn test toàn bộ hệ thống

## Chuẩn bị

### 1. Start Backend
```bash
cd be_THHT
npm start
```
✅ Backend chạy tại: `http://localhost:3002`

### 2. Start Frontend
```bash
cd ecommerce-client1
npm start
```
✅ Frontend chạy tại: `http://localhost:3000`

### 3. Kiểm tra RabbitMQ
```bash
rabbitmqctl status
```
✅ RabbitMQ đang chạy

### 4. Cấu hình Email
File `be_THHT/.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
```

## Demo Flow

### BƯỚC 1: Import dữ liệu (Admin)

#### 1.1. Import Brands
1. Truy cập: `http://localhost:3000/admin/brands`
2. Click **"Tạo File"** → Đợi "Tạo file thành công"
3. Click **"Import Brands"** → Đợi "Đã tạo dữ liệu thành công"
4. Click **"Xóa File"** → Đợi "Xóa file thành công"

✅ **Kiểm tra:**
```sql
SELECT * FROM Brand;
```

#### 1.2. Import Categories
1. Truy cập: `http://localhost:3000/admin/categories`
2. Làm tương tự như Brands

✅ **Kiểm tra:**
```sql
SELECT * FROM Category;
```

#### 1.3. Import Products
1. Truy cập: `http://localhost:3000/admin/products`
2. Làm tương tự như Brands
3. Xem danh sách products ở bảng bên dưới

✅ **Kiểm tra:**
```sql
SELECT id, name_product, price, stock FROM Product;
```

#### 1.4. Import Users (Optional)
1. Truy cập: `http://localhost:3000/admin/users`
2. Làm tương tự như Brands

✅ **Kiểm tra:**
```sql
SELECT id, name, email FROM User;
```

---

### BƯỚC 2: Mua hàng (User)

#### 2.1. Xem sản phẩm
1. Truy cập: `http://localhost:3000/`
2. Xem danh sách sản phẩm đã import

✅ **Thấy:** Danh sách products với giá, hình ảnh

#### 2.2. Thêm vào giỏ hàng
1. Click **"Thêm vào giỏ"** ở 3 sản phẩm khác nhau
2. Mỗi lần click sẽ có alert "Đã thêm vào giỏ hàng!"

✅ **Kiểm tra:**
```sql
SELECT * FROM Cart WHERE user_id = 1;
SELECT * FROM CartItem WHERE cart_id = 1;
```

#### 2.3. Xem giỏ hàng
1. Truy cập: `http://localhost:3000/cart`
2. Xem 3 sản phẩm vừa thêm

✅ **Thấy:**
- 3 sản phẩm với hình ảnh, tên, giá
- Số lượng mỗi sản phẩm
- Nút tăng/giảm số lượng
- Checkbox để chọn sản phẩm

#### 2.4. Chỉnh sửa giỏ hàng
1. **Tăng số lượng** sản phẩm 1 lên 3
2. **Giảm số lượng** sản phẩm 2 xuống 1
3. **Xóa** sản phẩm 3

✅ **Kiểm tra:**
- Tổng tiền thay đổi theo
- Database được update

#### 2.5. Chọn sản phẩm để đặt hàng
1. **Tick chọn** 2 sản phẩm đầu tiên
2. Xem tổng tiền chỉ tính 2 sản phẩm đã chọn
3. Nút "Tiến hành đặt hàng" hiển thị **(2)**

✅ **Thấy:**
- Checkbox được tick
- Tổng tiền = giá của 2 sản phẩm đã chọn
- Nút: "Tiến hành đặt hàng (2)"

#### 2.6. Vào trang đặt hàng
1. Click **"Tiến hành đặt hàng (2)"**
2. Chuyển đến `/order`

✅ **Thấy:**
- Chỉ 2 sản phẩm đã chọn
- Số lượng và giá đúng
- Form nhập email
- Tổng tiền

#### 2.7. Nhập thông tin và đặt hàng
1. Nhập email: `test@example.com`
2. Click **"Đặt hàng"**
3. Đợi "Đang xử lý..."
4. Thấy alert: "Đặt hàng thành công! Vui lòng kiểm tra email"
5. Tự động redirect về trang chủ

✅ **Kiểm tra:**
```sql
-- Order được tạo
SELECT * FROM Order ORDER BY id DESC LIMIT 1;

-- Order items
SELECT * FROM OrderItem WHERE order_id = (SELECT MAX(id) FROM Order);

-- Stock đã giảm
SELECT id, name_product, stock FROM Product WHERE id IN (1, 2);
```

#### 2.8. Kiểm tra email
1. Mở email inbox của `test@example.com`
2. Tìm email từ `your-email@gmail.com`
3. Subject: "Xác nhận đơn hàng #1"

✅ **Email bao gồm:**
- Order ID
- Bảng chi tiết sản phẩm
- Tổng tiền
- Trạng thái đơn hàng

---

### BƯỚC 3: Kiểm tra Backend

#### 3.1. Console Logs
```bash
# Trong terminal backend, xem logs:
📤 Order sent to queue: 1
⬅ Processing order: 1
✅ Email sent to test@example.com for order #1
✅ Updated stock for product 1: -3
✅ Updated stock for product 2: -1
✅ Order processed successfully: 1
```

#### 3.2. Success Logs
```bash
cat be_THHT/success.log
```
✅ Thấy: Logs về order thành công

#### 3.3. Error Logs (nếu có)
```bash
cat be_THHT/error.log
```
❌ Nếu có lỗi sẽ hiển thị ở đây

#### 3.4. RabbitMQ Management
1. Truy cập: `http://localhost:15672`
2. Login: `guest` / `guest`
3. Tab "Queues"
4. Tìm `ORDER_QUEUE`

✅ **Kiểm tra:**
- Messages processed
- Consumer active
- No errors

---

## Test Cases Nâng cao

### Test 1: Không đủ stock

**Setup:**
```sql
UPDATE Product SET stock = 1 WHERE id = 1;
```

**Steps:**
1. Thêm product 1 vào giỏ
2. Tăng số lượng lên 10
3. Chọn và đặt hàng

**Expected:**
- ✅ Order được tạo
- ✅ Email được gửi
- ❌ Stock không bị trừ
- ❌ Error log: "Insufficient stock for product..."

**Kiểm tra:**
```bash
cat error.log | grep "Insufficient stock"
```

### Test 2: Đặt nhiều orders liên tiếp

**Steps:**
1. Đặt order 1 với 2 sản phẩm
2. Đợi 5 giây
3. Đặt order 2 với 3 sản phẩm
4. Đợi 5 giây
5. Đặt order 3 với 1 sản phẩm

**Expected:**
- ✅ Cả 3 orders được tạo
- ✅ Cả 3 emails được gửi
- ✅ Stock được trừ chính xác
- ✅ RabbitMQ xử lý tuần tự

**Kiểm tra:**
```sql
SELECT id, total_amount, createdAt FROM Order ORDER BY id DESC LIMIT 3;
```

### Test 3: Email không hợp lệ

**Steps:**
1. Nhập email: `invalid-email`
2. Click "Đặt hàng"

**Expected:**
- ❌ HTML5 validation error
- ❌ Không thể submit

### Test 4: Không chọn sản phẩm

**Steps:**
1. Vào `/cart`
2. Không tick chọn sản phẩm nào
3. Thử click "Tiến hành đặt hàng"

**Expected:**
- ✅ Nút hiển thị "(0)"
- ✅ Vẫn có thể click
- ✅ Trang `/order` hiển thị "Bạn chưa chọn sản phẩm nào"

---

## Monitoring

### Database
```sql
-- Tổng số orders
SELECT COUNT(*) FROM Order;

-- Tổng doanh thu
SELECT SUM(total_amount) FROM Order;

-- Sản phẩm bán chạy
SELECT 
  p.name_product, 
  SUM(oi.quantity) as total_sold
FROM OrderItem oi
JOIN Product p ON oi.product_id = p.id
GROUP BY p.id
ORDER BY total_sold DESC;

-- Stock còn lại
SELECT name_product, stock FROM Product ORDER BY stock ASC;
```

### RabbitMQ
```bash
# List queues
rabbitmqctl list_queues

# Queue details
rabbitmqctl list_queues name messages consumers

# Connections
rabbitmqctl list_connections
```

### Logs
```bash
# Tail success logs
tail -f success.log

# Tail error logs
tail -f error.log

# Search for specific order
grep "order #1" success.log
```

---

## Cleanup

### Reset test data
```sql
-- Xóa orders
DELETE FROM OrderItem;
DELETE FROM Order;
ALTER TABLE Order AUTO_INCREMENT = 1;

-- Xóa cart
DELETE FROM CartItem;
DELETE FROM Cart;

-- Reset stock
UPDATE Product SET stock = 100;
```

### Clear logs
```bash
> success.log
> error.log
```

### Purge RabbitMQ queues
```bash
rabbitmqctl purge_queue ORDER_QUEUE
rabbitmqctl purge_queue LOG_QUEUE
```

---

## Troubleshooting

### Backend không chạy
```bash
cd be_THHT
npm install
npm start
```

### Frontend không chạy
```bash
cd ecommerce-client1
npm install
npm start
```

### RabbitMQ không chạy
```bash
# Windows
rabbitmq-server

# Linux/Mac
sudo systemctl start rabbitmq-server

# Docker
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:management
```

### Email không gửi được
1. Kiểm tra SMTP config trong `.env`
2. Tạo App Password cho Gmail
3. Test SMTP connection:
```bash
cd be_THHT
node test-email.js
```

### CORS error
- Đảm bảo backend chạy port 3002
- Đảm bảo frontend chạy port 3000
- Kiểm tra CORS config trong `server.ts`
