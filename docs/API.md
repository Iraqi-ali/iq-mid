# وثائق API - منصة الحجز الطبي

## Base URL
```
http://localhost:5000/api
```

## المصادقة

### تسجيل مستخدم جديد
```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "أحمد",
  "lastName": "محمد",
  "email": "ahmed@example.com",
  "password": "password123",
  "phone": "+966501234567",
  "role": "patient"
}
```

### تسجيل الدخول
```http
POST /auth/login
Content-Type: application/json

{
  "email": "ahmed@example.com",
  "password": "password123"
}
```

### الحصول على بيانات المستخدم الحالي
```http
GET /auth/me
Authorization: Bearer <token>
```

## العيادات

### الحصول على جميع العيادات
```http
GET /clinics?type=أسنان&city=الرياض&minRating=4
```

### الحصول على عيادة محددة
```http
GET /clinics/:id
```

### إنشاء عيادة جديدة
```http
POST /clinics
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "عيادة الأسنان الحديثة",
  "description": "عيادة متخصصة في علاج الأسنان",
  "type": "أسنان",
  "address": {
    "street": "شارع الملك فهد",
    "city": "الرياض",
    "coordinates": {
      "latitude": 24.7136,
      "longitude": 46.6753
    }
  },
  "phone": "+966112345678",
  "email": "info@clinic.com"
}
```

### الحصول على العيادات القريبة
```http
GET /clinics/nearby?lat=24.7136&lng=46.6753&distance=10
```

## المواعيد

### حجز موعد جديد
```http
POST /appointments
Authorization: Bearer <token>
Content-Type: application/json

{
  "doctor": "doctor_id",
  "clinic": "clinic_id",
  "date": "2024-01-15",
  "timeSlot": "10:00",
  "reason": "كشف روتيني"
}
```

### الحصول على مواعيدي
```http
GET /appointments
Authorization: Bearer <token>
```

## التقييمات

### إضافة تقييم
```http
POST /reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "clinic": "clinic_id",
  "doctor": "doctor_id",
  "appointment": "appointment_id",
  "rating": 5,
  "comment": "تجربة ممتازة"
}
```

## الأدوية والوصفات

### رفع وصفة طبية
```http
POST /prescriptions
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

### طلب أدوية
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "prescription": "prescription_id",
  "deliveryAddress": {
    "street": "...",
    "city": "...",
    "coordinates": {
      "latitude": 0,
      "longitude": 0
    }
  }
}
```
