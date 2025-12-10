# Hướng dẫn sử dụng tính năng Order

## Luồng đặt hàng

```
Trang chủ → Thêm vào giỏ → Giỏ hàng → Chọn sản phẩm → Đặt hàng → Nhận email
```

## Chi tiết từng bước

### 1. Thêm sản phẩm vào giỏ hàng
**Trang:** `/` (HomePage)

1. Xem danh sách sản phẩm
2. Click nút **"Thêm vào giỏ"**
3. Sản phẩm được lưu vào:
   - Redux store (localStorage)
   - Backend database (qua API)

### 2. Xem giỏ hàng
**Trang:** `/cart` (CartPage)

**Chức năng:**
- Xem tất cả sản phẩm trong giỏ
- Tăng/giảm số lượng
- Xóa sản phẩm
- **Chọn sản phẩm muốn đặt** (checkbox)
- Xem tổng tiền

**Lưu ý:**
- Phải **tick chọn** sản phẩm trước khi đặt hàng
- Có thể chọn một hoặc nhiều sản phẩm
- Nút "Tiến hành đặt hàng" hiển thị số lượng sản phẩm đã chọn

### 3. Trang đặt hàng
**Trang:** `/order` (OrderPage)

**Hiển thị:**
- Danh sách sản phẩm đã chọn từ giỏ hàng
- Số lượng và giá của từng sản phẩm
- Tổng tiền đơn hàng

**Thông tin cần nhập:**
- **Email nhận xác nhận** (bắt buộc)
  - Email này sẽ nhận thông tin chi tiết đơn hàng
  - Bao gồm: danh sách sản phẩm, số lượng, giá, tổng tiền

**Hành động:**
- Click **"Đặt hàng"** để tạo order
- Click **"Quay lại giỏ hàng"** để chỉnh sửa

### 4. Xử lý đơn hàng (Backend)

Khi click "Đặt hàng":

1. **Tạo order trong database**
   - Lưu thông tin order
   - Lưu chi tiết sản phẩm (order items)

2. **Gửi vào RabbitMQ Queue**
   - Queue: `ORDER_QUEUE`
   - Xử lý bất đồng bộ

3. **Consumer xử lý:**
   - ✅ Gửi email xác nhận đến địa chỉ đã nhập
   - ✅ Trừ số lượng sản phẩm trong kho

4. **Trả response cho client**
   - Thông báo "Đặt hàng thành công"
   - Redirect về trang chủ

### 5. Nhận email xác nhận

**Email bao gồm:**
- Order ID
- Bảng chi tiết sản phẩm:
  - Tên sản phẩm
  - Số lượng
  - Đơn giá
  - Thành tiền
- Tổng tiền
- Trạng thái đơn hàng
- Phương thức thanh toán

## Code Flow

### CartPage.tsx
```typescript
1. Load sản phẩm từ backend
2. Hiển thị với checkbox
3. User tick chọn sản phẩm
4. Click "Tiến hành đặt hàng"
5. Navigate to /order
```

### OrderPage.tsx
```typescript
1. Lấy items từ Redux (sản phẩm đã chọn)
2. Load chi tiết từ backend
3. Lọc ra sản phẩm có trong Redux items
4. Hiển thị danh sách
5. User nhập email
6. Click "Đặt hàng"
7. Call API: orderService.createOrder()
8. Hiển thị thông báo
9. Redirect về trang chủ
```

### Backend Flow
```typescript
orderController.createOrder()
  ↓
1. Tạo order trong DB
2. Lấy user info (email)
3. Lấy product info (tên)
4. Gửi vào RabbitMQ
5. Return response
  ↓
RabbitMQ Consumer
  ↓
1. Gửi email (async)
2. Trừ stock (async)
```

## API Endpoints

### Create Order
```
POST /api/order/add

Body:
{
  "user_id": 1,
  "total_amount": 500,
  "order_status": "pending",
  "payment_status": "unpaid",
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 100
    }
  ]
}

Response:
{
  "message": "Đơn hàng đã được tạo thành công",
  "order": {
    "id": 1,
    "user_id": 1,
    "total_amount": 500,
    ...
  }
}
```

### Get Cart Items
```
GET /api/cart/show/:cartId/:userId

Response:
{
  "cart": [
    {
      "product_id": 1,
      "name": "iPhone 14",
      "image": "...",
      "price": 100,
      "quantity": 2
    }
  ]
}
```

## Redux Store

### Cart Slice
```typescript
interface CartState {
  items: { [productId: number]: number }
}

// Example:
{
  items: {
    1: 2,  // Product 1: quantity 2
    3: 1,  // Product 3: quantity 1
    5: 3   // Product 5: quantity 3
  }
}
```

**Cách hoạt động:**
- Key: product_id
- Value: quantity
- Chỉ lưu sản phẩm đã chọn (checked)
- Sync với localStorage

## Testing

### Test Case 1: Đặt hàng thành công

**Steps:**
1. Vào trang chủ `/`
2. Click "Thêm vào giỏ" ở 2-3 sản phẩm
3. Vào `/cart`
4. Tick chọn 2 sản phẩm
5. Click "Tiến hành đặt hàng (2)"
6. Nhập email: `test@example.com`
7. Click "Đặt hàng"

**Expected:**
- ✅ Thông báo "Đặt hàng thành công"
- ✅ Redirect về trang chủ
- ✅ Email được gửi đến `test@example.com`
- ✅ Stock của 2 sản phẩm giảm

### Test Case 2: Không chọn sản phẩm

**Steps:**
1. Vào `/cart`
2. Không tick chọn sản phẩm nào
3. Click "Tiến hành đặt hàng (0)"

**Expected:**
- ✅ Nút bị disable
- ❌ Không thể click

### Test Case 3: Không nhập email

**Steps:**
1. Vào `/cart`, chọn sản phẩm
2. Vào `/order`
3. Không nhập email
4. Click "Đặt hàng"

**Expected:**
- ✅ Nút "Đặt hàng" bị disable
- ✅ Alert: "Vui lòng nhập email"

### Test Case 4: Không đủ stock

**Setup:**
```sql
UPDATE Product SET stock = 1 WHERE id = 1;
```

**Steps:**
1. Thêm product 1 vào giỏ với quantity = 5
2. Đặt hàng

**Expected:**
- ✅ Order được tạo
- ✅ Email được gửi
- ❌ Stock không bị trừ
- ❌ Log error: "Insufficient stock"

## Troubleshooting

### Không thấy sản phẩm ở trang Order

**Nguyên nhân:**
- Chưa tick chọn sản phẩm ở CartPage
- Redux items rỗng

**Giải pháp:**
1. Quay lại `/cart`
2. Tick chọn sản phẩm
3. Click "Tiến hành đặt hàng"

### Email không được gửi

**Nguyên nhân:**
- SMTP config sai
- Email không hợp lệ
- RabbitMQ không chạy

**Giải pháp:**
1. Kiểm tra `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

2. Kiểm tra RabbitMQ:
```bash
rabbitmqctl status
```

3. Xem logs:
```bash
cat error.log | grep "email"
```

### Stock không bị trừ

**Nguyên nhân:**
- Product không tồn tại
- Không đủ stock
- Database error

**Giải pháp:**
1. Kiểm tra product:
```sql
SELECT * FROM Product WHERE id = 1;
```

2. Xem error logs:
```bash
cat error.log | grep "stock"
```

## Future Improvements

1. **Authentication**: Lấy user_id từ session/token
2. **Payment Integration**: Tích hợp cổng thanh toán
3. **Order History**: Xem lịch sử đơn hàng
4. **Order Tracking**: Theo dõi trạng thái đơn hàng
5. **Notification**: Push notification khi order thành công
6. **Inventory Check**: Kiểm tra stock trước khi cho phép đặt hàng
7. **Promo Code**: Áp dụng mã giảm giá
8. **Multiple Addresses**: Nhiều địa chỉ giao hàng
