export default function Lesson3() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 text-right bg-white" dir="rtl">
      {/* رأس الصفحة - Header Section */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
            الوحدة الأولى - الدرس الثالث
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-blue-600 italic">
          مظاهر الثورة وتنظيمها: 🎯
        </h1>
      </header>

      {/* المقدمة - Intro */}
      <div className="mb-12">
        <p className="text-2xl font-medium leading-relaxed text-slate-700 bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
          لم تكن ثورة 1919 مجرد انفجار عشوائي للغضب، بل أظهر الشعب المصري قدرة فائقة على التنظيم الذاتي ابتكار وسائل مقاومة أربكت حسابات الاحتلال البريطاني.
         
          <span className="text-blue-700 font-bold mx-2 italic underline decoration-blue-300" >التنظيم الذاتي </span> 
        </p>
      </div>

      {/* قسم الإدارة والتنظيم - Management Section */}
      <section className="mb-12 bg-linear-to-br from-blue-50 to-indigo-50 p-8 rounded-[2.5rem] border border-blue-100 relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-3xl font-black text-blue-900 mb-6 flex items-center gap-3">
            <span className="bg-white p-2 rounded-xl shadow-sm">🏛️</span> الإدارة والتنظيم: "اللجنة المركزية"
          </h2>
          <p className="text-xl text-slate-700 mb-6 leading-relaxed">
            بعد نفي سعد زغلول، تولت <strong className="text-blue-800">اللجنة المركزية للوفد</strong> في القاهرة إدارة الثورة وتوجيه الجماهير. كانت حلقة الوصل بين القيادة المنفية والشعب في الداخل.
          </p>
          <blockquote className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border-r-4 border-blue-400 italic text-slate-600 shadow-sm">
            "كانت المنشورات تُطبع وتوزع سراً، والتعليمات تصل إلى الأقاليم بدقة مذهلة رغم الحصار البريطاني."
          </blockquote>
        </div>
        {/* عنصر زخرفي خلفي */}
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl group-hover:bg-blue-300/30 transition-colors"></div>
      </section>

      {/* شبكة المقاومة - Resistance Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-slate-800 text-white p-8 rounded-[2.5rem] shadow-2xl hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-2xl font-black mb-6 text-blue-300 flex items-center gap-2">
            <span>📌</span> مظاهر الثورة الشاملة:
          </h3>
          <ul className="space-y-5">
            {[
              { t: "المظاهرات السلمية", d: "بدأت بالطلاب ثم انضمت لها كل الطوائف." },
              { t: "الإضرابات العامة", d: "أضرب الموظفون والمحامون، مما شلّ جهاز الدولة." },
              { t: "العصيان المدني", d: "رفض التعامل مع السلطات البريطانية أو الاعتراف بها." }
            ].map((item, idx) => (
              <li key={idx} className="flex gap-4 items-start group">
                <span className="text-blue-400 bg-blue-900/50 p-1 rounded-md group-hover:scale-125 transition-transform inline-block mt-1">✓</span>
                <p className="text-lg"><strong className="text-blue-200">{item.t}:</strong> {item.d}</p>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-white p-8 rounded-[2.5rem] border-4 border-double border-slate-200 hover:border-red-200 transition-colors">
          <h3 className="text-2xl font-black mb-6 text-red-800 flex items-center gap-2">
            <span>⚔️</span> ابتكارات المقاومة:
          </h3>
          <ul className="space-y-6">
            {[
              { i: "✂️", t: "حرب المواصلات", d: "قطع خطوط السكك الحديدية لعزل قوات الاحتلال." },
              { i: "🔌", t: "تدمير الاتصالات", d: "قطع أسلاك التلغراف والتليفون لمنع الأوامر العسكرية." },
              { i: "🛡️", t: "الجمعيات السرية", d: "ظهور جماعات مثل 'اليد السوداء' للدفاع عن الثوار." }
            ].map((item, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="text-2xl shrink-0">{item.i}</span>
                <p className="text-slate-700 text-lg leading-snug">
                   <strong className="text-red-700 block text-xl mb-1">{item.t}:</strong> {item.d}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* قسم الوسائط - Media Section */}
      <figure className="mb-16 group">
        <div className="relative overflow-hidden rounded-[3rem] shadow-2xl border-8 border-slate-50">
          <img 
            src="/images/24.jpeg" 
            alt="تلاحم شعبي في ثورة 1919" 
            className="w-full h-auto transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
          <figcaption className="absolute bottom-0 right-0 left-0 p-8 text-white text-center">
            <p className="text-xl font-bold leading-relaxed">
              تلاحم شعبي منقطع النظير أدى إلى تكوين لجان محلية لإدارة القرى والمدن بعيداً عن السلطة الإنجليزية.
            </p>
          </figcaption>
        </div>
      </figure>

      {/* الخاتمة والنتائج - Footer Section */}
      <footer className="grid md:grid-cols-2 gap-6">
        <div className="bg-red-50 p-8 rounded-3xl border-r-8 border-red-500 hover:bg-red-100 transition-colors">
          <h3 className="text-2xl font-black text-red-800 mb-4 flex items-center gap-2">
            <span>🚫</span> رد فعل الاحتلال:
          </h3>
          <p className="text-lg leading-relaxed text-slate-700">
            واجهت بريطانيا هذا التنظيم بالرصاص الحي، وحرق القرى (مثل قرية <span className="font-bold underline decoration-red-300">نزلة الشوبك</span>)، ونصب المشانق، لكنها فشلت في كسر إرادة الشعب.
          </p>
        </div>
        
        <div className="bg-amber-50 p-8 rounded-3xl border-r-8 border-amber-500 hover:bg-amber-100 transition-colors">
          <h3 className="text-2xl font-black text-amber-800 mb-4 flex items-center gap-2">
            <span>💡</span> سر قوة الثورة:
          </h3>
          <p className="text-lg leading-relaxed italic text-slate-700">
            قوة الثورة لم تكن في عدد المتظاهرين فقط، بل في قدرة المصريين على <span className="font-bold text-amber-900 underline decoration-amber-200">إدارة بلادهم بأنفسهم</span> وتحدي النظام الاستعماري بوسائل مبتكرة.
          </p>
        </div>
      </footer>
    </article>
  );
}