export default function Lesson4() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 text-right" dir="rtl">
      {/* رأس الصفحة - Header */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الأولى - الدرس الرابع
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-blue-600 italic">
          دور المرأة في ثورة 1919 🎯
        </h1>
      </header>

      {/* المقدمة */}
      <div className="prose prose-xl max-w-none text-gray-700 mb-12">
        <p className="text-xl md:text-2xl font-medium leading-relaxed bg-blue-50 p-8 rounded-3xl border-r-4 border-blue-400 shadow-sm">
          يُعد دور المرأة في ثورة 1919 من أهم وأقوى مظاهر الثورة، حيث سجل التاريخ خروج المرأة المصرية لأول مرة إلى المجال العام بشكل منظم للمشاركة في النضال الوطني ضد الاحتلال.
        </p>
      </div>

      {/* قسم القيادة والعمل المؤسسي */}
      <section className="mb-12 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-lg">
        <h2 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3">
          <span className="text-4xl">⚖️</span> لجنة الوفد المركزية للسيدات
        </h2>
        <p className="text-lg mb-8 text-gray-600">
          لم يقتصر دور المرأة على الشارع فقط، بل تم تأسيس <strong className="text-blue-700">"لجنة الوفد المركزية للسيدات"</strong> عام 1920 برئاسة هدى شعراوي، لتكون أول هيئة سياسية نسائية تنظم العمل الوطني.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border-t-4 border-blue-500 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-blue-800 mb-3 underline decoration-blue-200 underline-offset-8">هدى شعراوي</h3>
            <p className="text-gray-700 leading-relaxed">قادت أول مظاهرة نسائية كبرى، وكانت العقل المدبر لتنظيم حركة السيدات تحت لواء الوفد.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border-t-4 border-blue-500 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-blue-800 mb-3 underline decoration-blue-200 underline-offset-8">صفية زغلول</h3>
            <p className="text-gray-700 leading-relaxed">لُقبت بـ "أم المصريين"، فتحت بيتها (بيت الأمة) ليكون مقراً للثورة بعد نفي زوجها سعد زغلول.</p>
          </div>
        </div>
      </section>

      {/* الصورة التوضيحية */}
      <figure className="relative mb-16 group">
        <div className="overflow-hidden rounded-4xl shadow-2xl border-4 border-white">
          <img 
            src="/images/19.jpeg" 
            alt="مظاهرات السيدات في ثورة 1919" 
            className="w-full h-auto transition-transform duration-700 group-hover:scale-105" 
          />
        </div>
        <figcaption className="absolute -bottom-6 right-6 left-6 md:right-12 md:left-auto bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-xl max-w-md border-r-4 border-blue-600">
          <p className="font-bold text-slate-800 italic text-sm md:text-base">
            صورة توضح بسالة المرأة المصرية في مواجهة حصار جنود الاحتلال بقلب القاهرة عام 1919.
          </p>
        </figcaption>
      </figure>

      {/* دور المرأة في الأرياف */}
      <section className="mb-16 px-4">
        <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
          <span className="bg-green-100 p-2 rounded-lg">🌾</span> المرأة في الريف: المقاومة المنسية
        </h3>
        <p className="text-lg leading-relaxed text-gray-700 bg-gray-50 p-6 rounded-2xl">
          لم تكن الثورة ابنة المدينة فقط؛ ففي القرى والأقاليم، شاركت الفلاحات في <span className="font-bold text-red-600">قطع خطوط السكك الحديدية</span> لمنع وصول إمدادات الإنجليز، وقمن بتموين الثوار في الحقول بالماء والغذاء، وسقطت منهن شهيدات في مواجهات مباشرة.
        </p>
      </section>

      {/* تفاصيل المشاركة النوعية */}
      <section className="bg-linear-to-br from-slate-800 to-blue-900 text-white p-8 md:p-12 rounded-[3rem] shadow-2xl mb-12">
        <h3 className="text-3xl font-black mb-10 border-b border-white/20 pb-6 text-blue-200 text-center">
          🔎 كيف صنعت المرأة الفارق؟
        </h3>
        <div className="space-y-8">
          <div className="flex gap-6 items-start group">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shrink-0 text-2xl shadow-lg group-hover:bg-blue-400 transition-colors">🗳️</div>
            <div>
              <h4 className="text-xl font-bold mb-2 text-blue-300">1. الاحتجاج السياسي المباشر</h4>
              <p className="text-blue-50/80 text-lg">أرسلن البرقيات والاحتجاجات إلى السفارات الأجنبية والهيئات الدولية للتنديد بسياسة بريطانيا.</p>
            </div>
          </div>
          
          <div className="flex gap-6 items-start group">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shrink-0 text-2xl shadow-lg group-hover:bg-blue-400 transition-colors">🚑</div>
            <div>
              <h4 className="text-xl font-bold mb-2 text-blue-300">2. العمل الميداني السري</h4>
              <p className="text-blue-50/80 text-lg">لعبن دوراً حيوياً في نقل المنشورات السرية تحت ملابسهن، وتأمين أماكن اختباء الثوار المطاردين.</p>
            </div>
          </div>

          <div className="flex gap-6 items-start group">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shrink-0 text-2xl shadow-lg group-hover:bg-blue-400 transition-colors">🛡️</div>
            <div>
              <h4 className="text-xl font-bold mb-2 text-blue-300">3. سلاح المقاطعة</h4>
              <p className="text-blue-50/80 text-lg">قادت السيدات حملات مقاطعة البضائع والمنتجات الإنجليزية والامتناع عن التعامل مع البنوك البريطانية.</p>
            </div>
          </div>
        </div>
      </section>

      {/* معلومة تاريخية هامة */}
      <footer className="bg-red-50 p-8 rounded-3xl border-r-8 border-red-500 flex flex-col md:flex-row gap-6 items-center transition-transform hover:scale-[1.01]">
        <div className="text-5xl animate-pulse">💡</div>
        <div>
          <h4 className="text-xl font-black text-red-800 mb-2">حدث لا يُنسى:</h4>
          <p className="text-lg leading-relaxed text-red-900/80">
            في مارس 1919، حاصرت القوات البريطانية مظاهرة نسائية بالأسلحة، لكن السيدات رفضن التفرق ووقفن في ثبات أمام المدافع لساعات، مما أثار دهشة الصحافة العالمية وأجبر الاحتلال على التراجع.
          </p>
        </div>
      </footer>
    </article>
  );
}