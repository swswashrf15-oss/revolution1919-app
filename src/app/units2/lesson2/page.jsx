export default function Lesson2() {
  const events = [
    { text: "اندلاع المظاهرات في القاهرة", detail: "بدأت في مارس 1919 من طلبة جامعة الأزهر والمدارس العليا." },
    { text: "انتشار الثورة في أقاليم مصر", detail: "انتقلت الشرارة من العاصمة إلى القرى والمدن في وقت قياسي." },
    { text: "مشاركة جميع فئات الشعب", detail: "توحد المسلمون والأقباط تحت شعار 'الهلال مع الصليب'." },
    { text: "الدور التاريخي للمرأة المصرية", detail: "خرجت أول مظاهرة نسائية بقيادة هدى شعراوي تضم 300 سيدة." },
    { text: "تعطّل المرافق والمواصلات", detail: "قام الثوار بقطع خطوط السكك الحديدية والتلغراف لشل تحركات الاحتلال." },
    { text: "استخدام بريطانيا القوة للقمع", detail: "استخدم الاحتلال الطائرات والمدافع لمواجهة المتظاهرين في القرى." }
  ];

  return (
    <article className="max-w-5xl mx-auto p-6 md:p-12 text-right bg-white" dir="rtl">
      {/* رأس الصفحة - Header Section */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-6 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الأولى - الدرس الثاني
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-blue-600 italic">
          أحداث ثورة 1919: 🎯
        </h1>
      </header>

      {/* المحتوى الرئيسي - Main Content */}
      <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
        
        {/* قائمة الأحداث - Timeline List */}
        <section className="space-y-8">
          <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
            <span className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg">1</span>
            التسلسل الزمني للأحداث
          </h3>
          
          <div className="space-y-5 border-r-2 border-slate-100 pr-4">
            {events.map((event, i) => (
              <div 
                key={i} 
                className="group p-6 bg-slate-50 border border-transparent rounded-2xl hover:bg-white hover:border-blue-200 hover:shadow-xl transition-all duration-300 relative"
              >
                {/* أيقونة النقطة على الخط الزمني */}
                <div className="absolute top-1/2 -right-5.25 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-sm group-hover:scale-125 transition-transform"></div>
                
                <h4 className="flex items-center gap-2 text-xl font-black text-blue-900 mb-2">
                  <span className="text-blue-500 group-hover:rotate-12 transition-transform">📍</span> 
                  {event.text}
                </h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {event.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* القسم الجانبي - Sticky Sidebar */}
        <aside className="lg:sticky lg:top-8 space-y-8">
          <figure className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
            <img 
              src="/images/27.jpeg" 
              alt="أحداث ثورة 1919" 
              className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
            />
          </figure>
          
          <div className="bg-amber-50 p-8 rounded-4xl border-r-8 border-amber-400 shadow-sm relative overflow-hidden">
            <div className="absolute -left-4 -top-4 text-7xl opacity-10 grayscale">💡</div>
            <h4 className="text-xl font-black text-amber-900 mb-3 relative z-10">معلومة تاريخية هامة:</h4>
            <p className="text-amber-800 text-lg leading-relaxed relative z-10 italic">
              تعتبر ثورة 1919 هي المرة الأولى التي يظهر فيها مفهوم <strong className="text-amber-950 underline decoration-amber-300">"الوحدة الوطنية"</strong> بشكل عملي، حيث هتفت الكنائس والمساجد بنفس الشعارات ضد المستعمر.
            </p>
          </div>
        </aside>
      </div>

      {/* قسم فئات الشعب - Participants Section */}
      <section className="bg-slate-900 text-white p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
        {/* خلفية جمالية */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <h3 className="text-3xl md:text-4xl font-black mb-12 text-center text-blue-400 relative z-10">
          أبطال الثورة من كل فئات الشعب
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {[
            { icon: "🎓", title: "الطلبة", desc: "المحرك الأول، بدأت المظاهرات من طلبة الحقوق والمهندسخانة والطب." },
            { icon: "🚜", title: "الفلاحون", desc: "قطعوا خطوط السكك الحديدية والتلغراف لعزل قوات الاحتلال ومنع إمداداتهم." },
            { icon: "👷", title: "العمال", desc: "أضرب عمال السكك الحديدية والورش والمواصلات، مما أصاب الدولة بالشلل التام." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/20 transition-all text-center group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">{item.icon}</div>
              <h4 className="font-black text-2xl mb-3 text-blue-200">{item.title}</h4>
              <p className="text-blue-50/80 leading-relaxed italic">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}