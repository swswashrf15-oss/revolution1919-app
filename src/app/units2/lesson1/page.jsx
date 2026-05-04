export default function Lesson1() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 text-right bg-white" dir="rtl">
      {/* رأس الصفحة - Header */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-6 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الثانية - الدرس الأول
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-blue-600 italic">
          الشرارة الأولى للثورة: 🎯
        </h1>
      </header>

      <div className="prose prose-xl max-w-none text-gray-700 leading-relaxed">
        
        {/* أسباب الثورة */}
        <section className="mb-12">
          <h2 className="text-3xl font-black text-slate-800 mb-6 flex items-center gap-3">
            <span className="bg-amber-100 p-2 rounded-lg text-2xl">🔦</span> مقدمات الانفجار: لماذا ثار المصريون؟
          </h2>
          <p className="mb-6 text-xl text-slate-600">
            لم تكن ثورة 1919 وليدة الصدفة، بل كانت نتيجة تراكمات سياسية واقتصادية صعبة عاشها الشعب المصري خلال الحرب العالمية الأولى:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pr-0">
            {[
              "إعلان الحماية البريطانية على مصر 1914.",
              "تسخير موارد مصر لخدمة القوات البريطانية.",
              "فرض الأحكام العرفية وتكميم الصحافة.",
              "نمو الوعي القومي بضرورة الاستقلال."
            ].map((text, index) => (
              <li key={index} className="bg-slate-50 p-5 rounded-2xl shadow-sm border-r-4 border-amber-500 hover:bg-amber-50 transition-colors">
                <span className="text-amber-600 ml-2">📌</span> {text}
              </li>
            ))}
          </ul>
        </section>

        {/* تشكيل الوفد */}
        <section className="bg-blue-50 p-8 rounded-[2.5rem] mb-12 border border-blue-100 relative overflow-hidden group">
          <h3 className="text-2xl font-black text-blue-900 mb-4 italic flex items-center gap-2">
             🤝 تأليف الوفد المصري
          </h3>
          <p className="text-lg leading-relaxed text-blue-900/80 mb-6">
            عقب انتهاء الحرب عام 1918، توجه <strong>سعد زغلول</strong> وزملاؤه (عبد العزيز فهمي وعلي شعراوي) لمقابلة المندوب السامي البريطاني للمطالبة بالسفر لباريس لعرض قضية استقلال مصر في <strong>مؤتمر السلام</strong>.
          </p>
          <div className="p-6 bg-white rounded-2xl border-2 border-dashed border-blue-200 text-xl font-medium shadow-sm">
            <span className="text-red-600 font-black ml-2">⚠️ رد الإنجليز:</span> 
            رفضت السلطات البريطانية الطلب بحجة أن الوفد لا يمثل الشعب، فبدأت هنا ملحمة <span className="text-blue-700 underline decoration-blue-300 underline-offset-4">"التوكيلات الشعبية"</span>.
          </div>
        </section>

        {/* الصورة القيادية */}
        <figure className="my-16 text-center group">
          <div className="relative inline-block overflow-hidden rounded-[3rem] shadow-2xl border-8 border-slate-50">
            <img
              src="/images/26.jpeg" 
              alt="سعد زغلول" 
              className="max-w-full h-auto transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <figcaption className="mt-6 text-slate-500 italic font-bold text-lg">
            "سعد زغلول: قائد الحركة الوطنية ورمز الثورة المصرية"
          </figcaption>
        </figure>

        {/* لحظة الانفجار */}
        <section className="mb-12">
          <h3 className="text-3xl font-black text-red-900 flex items-center gap-3 mb-8">
            <span className="animate-pulse">🔥</span> شرارة الثورة: اعتقال القادة
          </h3>
          <div className="space-y-8 relative before:absolute before:right-6 before:top-0 before:bottom-0 before:w-1 before:bg-red-100">
            <div className="relative pr-14 group">
              <div className="absolute right-3 top-1 w-6 h-6 bg-red-600 rounded-full border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
              <span className="bg-red-900 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">8 مارس 1919</span>
              <p className="mt-3 font-black text-2xl text-slate-800 leading-tight">إلقاء القبض على سعد زغلول وثلاثة من زملائه وإيداعهم سجن قصر النيل.</p>
            </div>
            
            <div className="relative pr-14 group">
              <div className="absolute right-3 top-1 w-6 h-6 bg-red-600 rounded-full border-4 border-white shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
              <span className="bg-red-900 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">9 مارس 1919</span>
              <p className="mt-3 font-black text-2xl text-slate-800 leading-tight">نفي القادة إلى جزيرة مالطا، مما فجر بركاناً من الغضب الشعبي لم يحسب له الاحتلال حساباً.</p>
            </div>
          </div>
        </section>

        {/* تحليل تربوي */}
        <footer className="bg-slate-900 text-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          
          <h4 className="text-2xl font-black mb-6 flex items-center gap-3 text-blue-400">
            <span className="text-4xl">💡</span> لماذا نعتبر النفي "شرارة" وليس "سبباً"؟
          </h4>
          <div className="text-xl text-slate-300 leading-relaxed space-y-4">
            <p>
              لأن <strong className="text-white underline decoration-blue-500">الأسباب</strong> كانت كامنة تحت الرماد (الظلم، الاحتلال، الرغبة في الحرية).
            </p>
            <p className="bg-white/5 p-6 rounded-2xl border border-white/10">
              أما <strong className="text-white underline decoration-red-500">الشرارة</strong> فهي الفعل المباشر الذي جعل الغضب يتحول من "شعور صامت" إلى "حركة هادرة" في الشوارع.
            </p>
          </div>
          <div className="mt-10 p-6 bg-linear-to-l from-blue-600 to-indigo-700 rounded-2xl flex flex-col md:flex-row items-center gap-4 shadow-lg transform hover:scale-[1.02] transition-transform">
            <span className="text-3xl animate-bounce">🚀</span>
            <p className="font-black text-xl text-center md:text-right leading-tight">
              النتيجة المذهلة: انطلقت الثورة من القاهرة لتشمل العمال، الفلاحين، والطلبة في كل شبر من أرض مصر.
            </p>
          </div>
        </footer>

      </div>
    </article>
  );
}