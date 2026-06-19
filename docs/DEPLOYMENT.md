# دليل النشر على Render

## 📋 المتطلبات المسبقة
1. حساب على [Render](https://render.com)
2. مستودع GitHub متصل بالمشروع
3. قاعدة بيانات MongoDB (يمكن استخدام MongoDB Atlas المجاني)

---

## 🗄️ أولاً: إعداد قاعدة البيانات (MongoDB Atlas)

### خطوات إنشاء قاعدة البيانات:
1. اذهب إلى [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ حساب مجاني
3. أنشئ Cluster جديد (اختر الخطة المجانية M0)
4. أنشئ مستخدم لقاعدة البيانات واحفظ اسم المستخدم وكلمة المرور
5. في Network Access، أضف `0.0.0.0/0` للسماح بالاتصال من أي مكان
6. احصل على Connection String وسيكون بهذا الشكل:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/medical-booking?retryWrites=true&w=majority
   ```

---

## 🌐 ثانياً: نشر الخادم الخلفي (Backend) على Render

### خطوات النشر:

1. **تسجيل الدخول إلى Render**
   - اذهب إلى [render.com](https://render.com)
   - سجل الدخول بحساب GitHub

2. **إنشاء Web Service جديد**
   - انقر على "New +" → "Web Service"
   - اختر المستودع الخاص بك من GitHub

3. **إعدادات الخدمة:**

```
Name: medical-booking-api
Region: Frankfurt (أو الأقرب لمستخدميك)
Branch: main
Root Directory: server
Runtime: Node
Build Command: npm install
Start Command: node index.js
Instance Type: Free
```

4. **إضافة متغيرات البيئة (Environment Variables):**

في قسم Environment Variables، أضف التالي:

```bash
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medical-booking?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FRONTEND_URL=https://your-frontend-app.onrender.com
BCRYPT_ROUNDS=10
```

⚠️ **مهم:** 
- استبدل `username` و `password` بمعلومات قاعدة البيانات الخاصة بك
- غيّر `JWT_SECRET` إلى قيمة عشوائية آمنة
- استبدل `FRONTEND_URL` برابط الواجهة الأمامية بعد نشرها

5. **انقر على "Create Web Service"**
   - سيبدأ البناء والنشر تلقائياً
   - انتظر حتى تكتمل العملية (قد تستغرق 5-10 دقائق)
   - ستحصل على رابط مثل: `https://medical-booking-api.onrender.com`

---

## 🎨 ثالثاً: نشر الواجهة الأمامية (Frontend) على Render

### خطوات النشر:

1. **إنشاء Static Site جديد**
   - انقر على "New +" → "Static Site"
   - اختر المستودع الخاص بك من GitHub

2. **إعدادات الموقع:**

```
Name: medical-booking-client
Branch: main
Root Directory: client
Build Command: npm install && npm run build
Publish Directory: .next
```

3. **إضافة متغيرات البيئة:**

```bash
NEXT_PUBLIC_API_URL=https://medical-booking-api.onrender.com
NODE_ENV=production
```

⚠️ **مهم:** استبدل `NEXT_PUBLIC_API_URL` برابط الخادم الخلفي الذي حصلت عليه

4. **انقر على "Create Static Site"**
   - سيبدأ البناء والنشر
   - ستحصل على رابط مثل: `https://medical-booking-client.onrender.com`

---

## 🔧 رابعاً: تحديث الكود للنشر

### 1. تحديث ملف `server/config/db.js`:

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### 2. تحديث ملف `server/index.js`:

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const clinicRoutes = require('./routes/clinics');
const errorHandler = require('./middleware/error');

// اتصال قاعدة البيانات
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/clinics', clinicRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

### 3. تحديث ملف `client/services/api.js`:

```javascript
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// إضافة Token تلقائياً
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
```

---

## ✅ خامساً: التحقق من النشر

### اختبارات ما بعد النشر:

1. **اختبار صحة الخادم:**
   ```bash
   curl https://medical-booking-api.onrender.com/health
   ```
   يجب أن تحصل على: `{"status":"OK","message":"Server is running"}`

2. **اختبار الاتصال بقاعدة البيانات:**
   - تحقق من logs في Render للتأكد من اتصال MongoDB

3. **اختبار الواجهة الأمامية:**
   - افتح رابط الواجهة في المتصفح
   - تأكد من ظهور الصفحة الرئيسية بدون أخطاء

---

## 🔐 سادساً: نصائح أمنية مهمة

### 1. حماية CORS:
تأكد من أن `FRONTEND_URL` في الخادم يشير فقط لنطاقك

### 2. استخدام HTTPS:
Render يوفر HTTPS تلقائياً

### 3. حماية المتغيرات الحساسة:
- لا ترفع ملف `.env` أبداً إلى GitHub
- استخدم `.env.example` كنموذج فقط
- غيّر جميع المفاتيح السرية قبل النشر

### 4. تحديث JWT_SECRET:
أنشئ مفتاح قوي باستخدام:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🔄 سابعاً: التحديثات المستقبلية

### لتحديث التطبيق:
1. ادفع التغييرات إلى GitHub (`git push`)
2. Render سيقوم بالنشر التلقائي
3. راقب عملية النشر في لوحة التحكم

### لمراقبة الأداء:
- اذهب إلى Dashboard في Render
- راقب Logs و Metrics
- انتبه لاستهلاك الموارد في الخطة المجانية

---

## ⚠️ ملاحظات مهمة عن الخطة المجانية

### حدود الخطة المجانية:
- **Web Services**: تغلق بعد 15 دقيقة من عدم النشاط (تستيقظ عند الطلب التالي)
- **الوقت الشهري**: 750 ساعة شهرياً
- **الذاكرة**: 512 MB RAM
- **قاعدة البيانات**: استخدم MongoDB Atlas للخطة المجانية

### لتجنب الإغلاق التلقائي:
يمكنك استخدام خدمات مثل [UptimeRobot](https://uptimerobot.com) لإبقاء الخدمة نشنة:
1. أنشئ حساب مجاني
2. أضف Monitor جديد من نوع HTTP(s)
3. اضبطه ليفحص `/health` كل 5 دقائق

---

## 🆘 ثامناً: حل المشاكل الشائعة

### المشكلة: "Build Failed"
**الحل:**
- تحقق من logs لمعرفة الخطأ
- تأكد من وجود `package.json` في المجلد الصحيح
- تحقق من إصدار Node.js

### المشكلة: "Cannot connect to database"
**الحل:**
- تأكد من صحة `MONGODB_URI`
- تحقق من Network Access في MongoDB Atlas
- تأكد من إضافة `0.0.0.0/0`

### المشكلة: "CORS Error"
**الحل:**
- تحقق من `FRONTEND_URL` في متغيرات البيئة
- تأكد من إعداد CORS بشكل صحيح في `server/index.js`

### المشكلة: "Module not found"
**الحل:**
- تأكد من تثبيت جميع التبعيات في `package.json`
- تحقق من مسارات الاستيراد في الكود

---

## 📞 تاسعاً: روابط مفيدة

- [وثائق Render الرسمية](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Render Community Forum](https://community.render.com/)

---

## 🎉 عاشرًا: التهاني!

مبروك! تطبيقك الآن منتشر ويعمل على Render. 

**روابط تطبيقك:**
- 🔗 الواجهة الأمامية: `https://medical-booking-client.onrender.com`
- 🔗 الخادم الخلفي: `https://medical-booking-api.onrender.com`
- 🔗 API Documentation: `https://medical-booking-api.onrender.com/api-docs`

استمر في التطوير والتحسين! 🚀
