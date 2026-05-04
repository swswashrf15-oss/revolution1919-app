export default function Lesson1() {
  // بيانات البطاقات مع كتابة فئات الألوان كاملة لضمان عمل Tailwind
  const features = [
    { 
      title: "سياسيًا", 
      desc: "التحكم في تعيين الوزراء واتخاذ القرارات المصيرية وتهميش دور الخديوي.", 
      borderColor: "border-blue-500",
      textColor: "text-blue-700",
      icon: "⚖️" 
    },
    { 
      title: "اقتصاديًا", 
      desc: "توجيه الاقتصاد المصري بالكامل لخدمة المصالح الإنجليزية والمصانع البريطانية.", 
      borderColor: "border-emerald-500",
      textColor: "text-emerald-700",
      icon: "💰" 
    },
    { 
      title: "إداريًا", 
      desc: "سياسة 'النجلزة' وزرع مستشارين إنجليز في كافة الوزارات والهيئات السيادية.", 
      borderColor: "border-purple-500",
      textColor: "text-purple-700",
      icon: "👔" 
    }
  ];

  return (
    <article className="max-w-5xl mx-auto p-4 md:p-10 text-right space-y-16" dir="rtl">
      
      {/* الرأس - Header */}
      <header className="border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-6 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الأولى - الدرس الأول
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
          طبيعة الاحتلال البريطاني لمصر <br className="hidden md:block" /> (1882–1914)
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 leading-relaxed italic border-r-4 border-slate-300 pr-4">
          "بعد فشل الثورة العرابية، فرضت بريطانيا سيطرتها على مصر بشكل غير مباشر؛ أبقت على الحكم المحلي شكليًا، بينما كانت السلطة الفعلية بيد المندوب السامي."
        </p>
      </header>

      {/* قسم الصورة - Media Section */}
      <figure className="relative group">
        <div className="absolute -inset-2 bg-blue-50 rounded-[2.5rem] rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
        <div className="relative bg-white p-3 rounded-4xl shadow-2xl border border-slate-100 overflow-hidden">
          <img 
            src="/images/30.jpeg" 
            alt="الاحتلال البريطاني في مصر" 
            className="w-full h-auto rounded-2xl object-cover hover:scale-[1.02] transition-transform duration-700" 
          />
          <figcaption className="p-4 text-center text-slate-500 font-bold bg-slate-50 mt-3 rounded-xl text-sm md:text-base">
            📸 السيطرة السياسية والتمثيل البريطاني الرسمي في القاهرة
          </figcaption>
        </div>
      </figure>

      {/* التحليل - Analysis Section */}
      <section>
        <h2 className="text-3xl font-black text-slate-800 mb-10 flex items-center gap-3">
          <span className="w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-2xl shadow-lg">🔍</span>
          تحليل طبيعة السيطرة الاستعمارية:
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div 
              key={idx} 
              className={`bg-white p-8 rounded-3xl border-b-8 ${item.borderColor} shadow-xl shadow-slate-200/50 hover:-translate-y-3 transition-all duration-300`}
            >
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className={`text-2xl font-black ${item.textColor} mb-4`}>{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* الاقتصاد - Economic Section */}
      <section className="bg-slate-50 rounded-[3.5rem] p-8 md:p-14 border border-slate-200 shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10 space-y-8">
          <h3 className="text-3xl font-black text-slate-800 flex items-center gap-4">
            <span className="p-3 bg-white rounded-2xl shadow-md text-2xl">📊</span>
            التوجهات الاقتصادية للاحتلال:
          </h3>
          
          <div className="grid md:grid-cols-1 gap-4">
            {[
              "تحويل مصر إلى مزرعة قطن لتزويد المصانع البريطانية بالمادة الخام.",
              "محاربة الصناعة المحلية لضمان تسويق المنتجات الإنجليزية في مصر.",
              "إغراق البلاد في القروض لربط القرار السياسي بالتبعية الاقتصادية."
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-5 text-xl text-slate-700 bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-sm hover:bg-white transition-colors">
                <span className="w-10 h-10 shrink-0 flex items-center justify-center bg-blue-600 text-white rounded-full font-black shadow-md">
                  {i + 1}
                </span>
                <p className="font-medium">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الخاتمة - Summary Footer */}
      <footer className="bg-linear-to-l from-slate-900 to-blue-900 text-white rounded-[3rem] p-10 md:p-14 relative overflow-hidden shadow-2xl">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none scale-150">
          <svg width="150" height="150" viewBox="0 0 200 200" fill="currentColor">
             <path d="M100 0L122.45 77.55L200 100L122.45 122.45L100 200L77.55 122.45L0 100L77.55 77.55L100 0Z" />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl bg-white/20 p-2 rounded-xl backdrop-blur-md">💡</span>
            <span className="text-2xl font-black tracking-widest text-blue-300 uppercase">نتيجه التاريخية</span>
          </div>
          <p className="text-2xl md:text-4xl font-light leading-snug">
            تحولت مصر إلى <span className="text-blue-400 font-black underline decoration-wavy decoration-blue-500/50">تبعية كاملة</span>، حيث سُلبت إرادتها السياسية وأصبح المندوب السامي هو الحاكم الفعلي للبلاد.
          </p>
        </div>
      </footer>

    </article>
  );
}