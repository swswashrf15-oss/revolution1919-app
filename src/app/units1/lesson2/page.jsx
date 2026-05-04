export default function Lesson2() {
  const hardships = [
    { text: "فرض الأحكام العرفية وتجميد الحياة السياسية", icon: "⚖️" },
    { text: "منع حرية التنقل وتكميم الصحافة بشكل كامل", icon: "🚫" },
    { text: "مصادرة المحاصيل الزراعية والمواشي بأسعار زهيدة", icon: "🌾" },
    { text: "تجنيد المصريين قسراً فيما عرف بـ (فيلق العمال)", icon: "⚒️" },
    { text: "استغلال الموانئ والسكك الحديدية لخدمة الجيش البريطاني", icon: "🚂" }
  ];

  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 text-right bg-white" dir="rtl">
      {/* رأس الصفحة - Header */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-6 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الأولى - الدرس الثاني
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-red-600 italic">
          مصر وأهوال الحرب العالمية الأولى: ⚠️
        </h1>
      </header>

      <div className="prose prose-xl max-w-none text-gray-700 leading-relaxed">
        
        {/* التحول السياسي الخطير */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-800 mb-6 flex items-center gap-3">
            <span className="bg-amber-100 p-2 rounded-lg text-2xl">📢</span> تحول سياسي جذري: 1914
          </h2>
          <p className="mb-6 text-xl text-slate-600">
            بمجرد اندلاع الحرب العالمية الأولى، اتخذت بريطانيا إجراءات عنيفة لتغيير وضع مصر القانوني وضمان سيطرتها الكاملة:
          </p>
          <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 relative overflow-hidden group">
            <p className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed italic relative z-10">
              "أعلنت بريطانيا <span className="text-red-700 underline decoration-wavy underline-offset-8" >الحماية البريطانية </span> على مصر، وأنهت تماماً السيادة العثمانية، ليبدأ فصل جديد من الاستنزاف."
            </p>
          </div>
        </section>

        {/* مظاهر المعاناة - Grid Style */}
        <section className="mb-12">
          <h3 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3">
            <span className="bg-red-50 p-2 rounded-lg text-2xl">⛓️</span> سياسة الاستنزاف (إجراءات الاحتلال)
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pr-0">
            {hardships.map((item, index) => (
              <li key={index} className="bg-slate-50 p-5 rounded-2xl shadow-sm border-r-4 border-red-500 hover:bg-red-50 transition-colors flex items-center gap-4">
                <span className="text-3xl">{item.icon}</span>
                <span className="font-bold text-slate-700 leading-snug">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* الصورة التوضيحية */}
        <figure className="my-16 text-center group">
          <div className="relative inline-block overflow-hidden rounded-[3rem] shadow-2xl border-8 border-slate-50">
            <img
              src="/images/5.jpeg" 
              alt="المصريون في الحرب" 
              className="max-w-full h-auto transition-transform duration-700 group-hover:scale-110 grayscale-20 group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <figcaption className="mt-6 text-slate-500 italic font-bold text-lg">
            "صورة توثيقية: الفلاحون المصريون يواجهون ظروف السخرة القاسية"
          </figcaption>
        </figure>

        {/* التوقيت الزمني للأحداث */}
        <section className="mb-12">
          <h3 className="text-3xl font-black text-red-900 flex items-center gap-3 mb-8">
            <span className="animate-pulse">📉</span> التدهور الاقتصادي والاجتماعي
          </h3>
          <div className="space-y-8 relative before:absolute before:right-6 before:top-0 before:bottom-0 before:w-1 before:bg-red-100">
            <div className="relative pr-14 group">
              <div className="absolute right-3 top-1 w-6 h-6 bg-red-600 rounded-full border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
              <span className="bg-slate-800 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md text-right inline-block" dir="rtl">على الصعيد الزراعي</span>
              <p className="mt-3 font-black text-2xl text-slate-800 leading-tight">الاستيلاء على القطن والمحاصيل بأسعار لا تغطي تكاليف الإنتاج.</p>
            </div>
            
            <div className="relative pr-14 group">
              <div className="absolute right-3 top-1 w-6 h-6 bg-red-600 rounded-full border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
              <span className="bg-slate-800 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md text-right inline-block" dir="rtl">على الصعيد الإنساني</span>
              <p className="mt-3 font-black text-2xl text-slate-800 leading-tight">إجبار أكثر من مليون مصري على العمل في ظروف غير إنسانية خلف خطوط النار.</p>
            </div>
          </div>
        </section>

        {/* تحليل تربوي - Footer Style */}
        <footer className="bg-slate-900 text-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-red-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          
          <h4 className="text-2xl font-black mb-6 flex items-center gap-3 text-red-400">
            <span className="text-4xl">💡</span> لماذا كانت هذه الفترة "المخاض الحقيقي" للثورة؟
          </h4>
          <div className="text-xl text-slate-300 leading-relaxed space-y-4">
            <p>
              لأن هذه الإجراءات مست <strong className="text-white underline decoration-red-500">لقمة عيش</strong> الإنسان المصري البسيط وكرامته الشخصية.
            </p>
            <p className="bg-white/5 p-6 rounded-2xl border border-white/10 italic">
              "لم يثُر المصريون فقط من أجل الشعارات السياسية، بل ثاروا لأن الاحتلال حول حياتهم إلى جحيم يومي لا يطاق."
            </p>
          </div>
          <div className="mt-10 p-6 bg-linear-to-l from-red-600 to-orange-700 rounded-2xl flex flex-col md:flex-row items-center gap-4 shadow-lg transform hover:scale-[1.02] transition-transform">
            <span className="text-3xl animate-bounce">🌋</span>
            <p className="font-black text-xl text-center md:text-right leading-tight text-white">
              النتيجة الحتمية: شُحن الشعب بطاقة غضب هائلة، كانت تنتظر فقط من يوجهها (وهو ما فعله سعد زغلول لاحقاً).
            </p>
          </div>
        </footer>

      </div>
    </article>
  );
}