export default function Lesson3() {
  // بيانات القادة لتسهيل الصيانة وتقليل التكرار
  const leaders = [
    {
      name: "مصطفى كامل",
      party: "الحزب الوطني",
      role: "بذل جهوداً جبارة في تدويل القضية المصرية وفضح جرائم الاحتلال (مثل حادثة دنشواي).",
      icon: "📜"
    },
    {
      name: "محمد فريد",
      party: "خلف مصطفى كامل",
      role: "وسع دائرة النضال لتشمل النقابات العمالية والمدارس الليلية لتثقيف الشعب مجاناً.",
      icon: "🛠️"
    }
  ];

  return (
    <article className="max-w-5xl mx-auto p-4 md:p-10 text-right bg-slate-50 min-h-screen" dir="rtl">
      
      {/* الترويسة العلوية - Header */}
      <header className="mb-12 border-b-8 border-blue-800 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800px-6 py-2 rounded-full text-sm font-black shadow-lg mb-6">
          الوحدة الأولى - الدرس الثالث
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-blue-900 leading-tight">
          تطور الحركة الوطنية <br />
          <span className="text-red-700 text-3xl md:text-4xl tracking-tighter">ما قبل انفجار الثورة</span>
        </h1>
      </header>

      <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-6 md:p-12 overflow-hidden">
        
        {/* الفقرة الافتتاحية */}
        <section className="relative mb-16 group">
          <div className="absolute inset-0 bg-emerald-500/5 rounded-4xl -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
          <p className="relative text-2xl md:text-3xl text-slate-700 leading-relaxed font-bold p-8 md:p-12 border-r-8 border-emerald-500 italic">
            "قبل عام 1919، لم يكن المصريون صامتين؛ بل ظهرت حركات وطنية منظمة هيأت التربة الخصبة للانفجار الشعبي الشامل."
          </p>
        </section>

        {/* قسم الوسائط - الخريطة/الصورة */}
        <figure className="my-16 group">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white group-hover:shadow-blue-200/50 transition-all duration-700">
            <img 
              src="/images/14.jpeg" 
              alt="خريطة تطور النضال الوطني" 
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
          </div>
          <figcaption className="text-center text-xl text-slate-500 mt-6 font-bold flex items-center justify-center gap-2">
            <span className="animate-bounce">📍</span> خريطة توضح مراحل تطور النضال الوطني قبل 1919
          </figcaption>
        </figure>

        {/* شبكة المعلومات: القادة والأدوار */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          
          {/* بطاقة القادة */}
          <section className="bg-linear-to-br from-slate-50 to-white p-8 rounded-4xl border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
            <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
               👤 أبرز قادة النضال:
            </h3>
            <div className="space-y-6">
              {leaders.map((leader, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{leader.icon}</span>
                    <span className="font-black text-blue-700 text-xl underline underline-offset-4">{leader.name}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    <strong className="text-slate-800">{leader.party}:</strong> {leader.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* بطاقة دور الحركات */}
          <section className="bg-linear-to-br from-amber-50/30 to-white p-8 rounded-4xl border border-amber-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
            <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
               🎯 الأهداف الجوهرية:
            </h3>
            <ul className="space-y-5">
              {[
                "نشر الوعي الوطني وكسر حاجز الخوف لدى الشعب.",
                "المطالبة الصريحة والعلنية بالاستقلال التام والجلاء.",
                "استخدام سلاح الصحافة والخطابة لإحراج بريطانيا دولياً."
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-4 text-lg text-slate-700 font-bold bg-white p-5 rounded-2xl shadow-sm border border-amber-50/50">
                  <span className="shrink-0 w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-black">✓</span>
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* صندوق التمييز - التحليل الفكري */}
        <section className="bg-slate-900 text-white p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] group-hover:bg-blue-600/30 transition-colors duration-1000"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-black mb-8 flex items-center gap-4 text-amber-400">
              <span className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">💡</span> التحول النوعي:
            </h3>
            <p className="text-2xl md:text-4xl font-light leading-snug tracking-tight">
              قبل 1919 كانت الحركة <span className="text-blue-400 font-black">"نخبوية"</span> مقتصرة على المثقفين، لكن ثورة 1919 حوّلتها إلى قوة <span className="text-emerald-400 font-black underline decoration-wavy underline-offset-12">"شعبية شاملة"</span> صهرت كافة فئات الأمة في بوتقة واحدة.
            </p>
          </div>
        </section>

        {/* قسم الفيديو التعليمي - CTA */}
        <section className="mt-20 p-12 bg-linear-to-br from-blue-700 to-indigo-900 rounded-[4rem] text-center text-white shadow-3xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          
          <div className="relative z-10">
            <div className="inline-block p-4 bg-white/10 rounded-full mb-6 group-hover:rotate-12 transition-transform">
              <svg width="60" height="60" fill="currentColor" viewBox="0 0 24 24"><path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77.42-1.56.42-4.81.42-4.81s0-3.25-.42-4.81zM10 15V9l5.2 3L10 15z"/></svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-4">وثائقي: جذور الحركة الوطنية</h3>
            <p className="text-blue-100 text-xl mb-10 opacity-80 max-w-2xl mx-auto italic">شاهد كيف تشكل الوعي المصري قبل اللحظة الحاسمة في تاريخنا الحديث</p>
            
            <a 
              href="https://youtu.be/cu4tAtqim84?si=Zv0CZ9QDW1TKNeuE" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-white text-blue-900 px-12 py-5 rounded-full font-black text-2xl hover:bg-blue-50 transition-all hover:scale-110 shadow-[0_20px_50px_rgba(0,0,0,0.3)] group"
            >
              <span className="text-3xl animate-pulse">▶️</span>
              مشاهدة الآن
            </a>
          </div>
        </section>

      </div>
    </article>
  );
}