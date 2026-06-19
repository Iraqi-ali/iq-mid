import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch clinics from API
    const fetchClinics = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/clinics`);
        const data = await response.json();
        if (data.success) {
          setClinics(data.data);
        }
      } catch (error) {
        console.error('Error fetching clinics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClinics();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Head>
        <title>منصة الحجز الطبي الشاملة</title>
        <meta name="description" content="احجز موعدك الطبي بسهولة" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">🏥 منصة الحجز الطبي</h1>
            <nav className="space-x-4 space-x-reverse">
              <Link href="/login" className="text-gray-700 hover:text-blue-600">
                تسجيل الدخول
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                حساب جديد
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-l from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            احجز موعدك الطبي بسهولة وسرعة
          </h2>
          <p className="text-xl mb-8 opacity-90">
            اعثر على أفضل العيادات والأطباء واحجز موعدك في دقائق
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/clinics" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              🔍 تصفح العيادات
            </Link>
            <Link 
              href="/map" 
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400"
            >
              🗺️ الخريطة
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">مميزات المنصة</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-5xl mb-4">🗺️</div>
              <h4 className="text-xl font-semibold mb-2">خريطة تفاعلية</h4>
              <p className="text-gray-600">اعرض جميع العيادات على الخريطة واعثر على الأقرب إليك</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h4 className="text-xl font-semibold mb-2">تقييمات موثوقة</h4>
              <p className="text-gray-600">اقرأ تقييمات المرضى السابقين قبل الحجز</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-5xl mb-4">💊</div>
              <h4 className="text-xl font-semibold mb-2">صرف أدوية</h4>
              <p className="text-gray-600">اطلب أدويتك إلكترونيًا مع التوصيل لمنزلك</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinics Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8 text-gray-800">أحدث العيادات</h3>
          {loading ? (
            <div className="text-center py-8">جاري التحميل...</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {clinics.slice(0, 6).map((clinic) => (
                <div key={clinic._id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-lg">{clinic.name}</h4>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {clinic.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{clinic.address.city}</p>
                  <div className="flex items-center text-yellow-500 mb-3">
                    {'⭐'.repeat(Math.floor(clinic.rating.average))}
                    <span className="text-gray-600 text-sm mr-2">
                      ({clinic.rating.average})
                    </span>
                  </div>
                  <Link 
                    href={`/clinics/${clinic._id}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    عرض التفاصيل ←
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 منصة الحجز الطبي الشاملة. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
