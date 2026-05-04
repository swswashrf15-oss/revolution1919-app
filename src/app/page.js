export default function Home() {
  return (
    <main className="min-h-screen p-8 flex flex-col items-center">
      {/* Hero Section */}
      <div className="w-full max-w-5xl bg-white rounded-3xl p-12 text-center shadow-xl border border-stone-100 mt-10">
        <span className="bg-[#fff1f1] text-[#8b0000] px-4 py-1 rounded-full text-sm font-bold">
          مرحباً بك في رحلة التاريخ 📜
        </span>
        
        <h1 className="text-5xl font-black mt-6 mb-4 text-[#1a1a1a]">
          استكشف أسرار <span className="text-[#8b0000]">ثورة 1919</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          منصة تعليمية متكاملة تهدف للتعريف بكفاح الشعب المصري، وأسباب الثورة ونتائجها التي شكلت تاريخ مصر الحديث بأسلوب تفاعلي وشيق.
        </p>
        <div className="flex justify-center gap-4 mt-10">
          <a href="/units" className="bg-[#8b0000] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#a50000] transition-all shadow-lg shadow-red-200">
            ابدأ التعلم الآن
          </a>
          <a href="/about" className="bg-white border-2 border-stone-200 px-8 py-4 rounded-2xl font-bold hover:bg-stone-50 transition-all">
            عن المشروع
          </a>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mt-16">
        <Card title="الوحدات التعليمية" desc="دروس منظمة تغطي كافة جوانب الثورة بالتفصيل." icon="📚" link="/units" />
        <Card title="اختبارات زمنية" desc="قيم مستواك من خلال اختبارات حقيقية بنظام التوقيت." icon="⏱️" link="/exam" />
        <Card title="عن المشروع" desc="تعرف على فريق العمل والأهداف الإجرائية للمنصة." icon="ℹ️" link="/about" />
      </div>
    </main>
  );
}

function Card({ title, desc, icon, link }) {
  return (
    <a href={link} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all border-b-4 border-transparent hover:border-[#8b0000] text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </a>
  );
}