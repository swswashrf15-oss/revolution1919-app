export default function Lesson5() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-12 text-right bg-white" dir="rtl">
      {/* رأس الصفحة - Header */}
      <header className="mb-12 border-b-4 border-blue-600 pb-8 relative">
        <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-bold mb-4 shadow-sm">
          الوحدة الأولى - الدرس الخامس
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 leading-tight pr-4 border-r-8 border-blue-600 italic">
          نتائج الثورة وتصريح 1922 🎯
        </h1>
      </header>

      {/* المقدمة */}
      <p className="text-xl md:text-2xl font-medium mb-12 leading-relaxed text-slate-700 bg-blue-50/50 p-8 rounded-3xl border-r-4 border-blue-400">
        لم تكن ثورة 1919 مجرد ذكرى عابرة، بل أجبرت بريطانيا على تغيير سياستها تجاه مصر، مما أدى إلى مكاسب سياسية ودستورية غير مسبوقة وضعت حجر الأساس للدولة الحديثة.
      </p>

      {/* قسم الفيديو التعليمي - تم إصلاح رابط اليوتيوب ليقبل التضمين */}
      <section className="mb-16">
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-blue-600">🎥</span> فيديو توضيحي: ملخص النتائج
        </h3>
        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video relative group border-4 border-white">
          {/* ملاحظة: لتحميل الفيديو فعلياً يجب استخدام رابط /embed/ بدلاً من الرابط المختصر */}
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/fgFo_MzVPZY" 
            title="فيديو شرح نتائج ثورة 1919"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* قسم تصريح 28 فبراير */}
      <section className="bg-slate-900 text-white p-8 md:p-12 rounded-[3rem] mb-16 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <h2 className="text-3xl font-black mb-8 flex items-center gap-4 relative z-10">
          <span className="p-3 bg-blue-600 rounded-2xl text-3xl shadow-lg shadow-blue-500/20">📜</span> 
          تصريح 28 فبراير 1922
        </h2>
        
        <p className="mb-10 text-blue-100 text-xl leading-relaxed relative z-10 border-r-2 border-blue-500/30 pr-4">
          بموجب هذا التصريح، اعترفت بريطانيا بمصر كدولة مستقلة ذات سيادة <span className="text-amber-400 font-bold">(رغم بقاء بعض القيود)</span>، وتم إلغاء الحماية التي فُرضت عام 1914.
        </p>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {/* المكتسبات */}
          <div className="bg-white/5 p-8 rounded-3xl backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <h4 className="font-black text-blue-400 mb-6 text-xl flex items-center gap-2">
              <span className="bg-blue-400/20 p-1 rounded-full text-sm">✅</span> ما حققه التصريح:
            </h4>
            <ul className="space-y-4 text-blue-50/90 text-lg">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span> رفع الحماية البريطانية رسمياً عن مصر.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span> إعلان مصر دولة مستقلة ذات سيادة.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">•</span> استعادة وزارة الخارجية المصرية لعملها.
              </li>
            </ul>
          </div>
          
          {/* التحفظات */}
          <div className="bg-red-500/5 p-8 rounded-3xl backdrop-blur-md border border-red-500/20 hover:bg-red-500/10 transition-colors">
            <h4 className="font-black text-red-400 mb-6 text-xl flex items-center gap-2">
              <span className="bg-red-400/20 p-1 rounded-full text-sm">⚠️</span> التحفظات الأربعة (القيود):
            </h4>
            <ol className="space-y-4 text-red-50/80 text-lg">
              <li className="flex gap-3">
                <span className="bg-red-500/20 px-2 rounded font-bold">1</span> تأمين مواصلات الإمبراطورية.
              </li>
              <li className="flex gap-3">
                <span className="bg-red-500/20 px-2 rounded font-bold">2</span> الدفاع عن مصر ضد أي اعتداء.
              </li>
              <li className="flex gap-3">
                <span className="bg-red-500/20 px-2 rounded font-bold">3</span> حماية المصالح والأقليات.
              </li>
              <li className="flex gap-3">
                <span className="bg-red-500/20 px-2 rounded font-bold">4</span> بقاء وضع السودان معلقاً.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* قسم الصورة والدستور */}
      <section className="mb-16 flex flex-col md:flex-row gap-10 items-center bg-slate-50 p-8 rounded-[3rem] border border-slate-100 shadow-sm group">
        <div className="md:w-1/2 order-2 md:order-1">
          <h3 className="text-3xl font-black text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-blue-600 text-4xl">🏛️</span> دستور 1923
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            نتج عن الثورة صدور أول دستور حديث، والذي نص لأول مرة على أن 
            <span className="text-blue-700 font-bold block mt-2 text-2xl italic">"الأمة هي مصدر السلطات"</span>
          </p>
          <p className="text-slate-600 text-lg border-r-4 border-slate-300 pr-4">
            أدى هذا الدستور لإجراء أول انتخابات برلمانية حرة في تاريخ مصر، والتي انتهت بفوز ساحق لحزب الوفد برئاسة سعد زغلول.
          </p>
        </div>
        <div className="md:w-1/2 order-1 md:order-2 relative">
          <div className="absolute inset-0 bg-blue-200 rounded-4xl rotate-3 -z-10 group-hover:rotate-0 transition-transform"></div>
          <img 
            src="/images/45.jpeg" 
            alt="وثيقة دستور 1923" 
            className="rounded-4xl shadow-xl w-full h-auto transition-transform group-hover:-translate-y-2"
          />
        </div>
      </section>

      {/* الخلاصة - استنتاجات الدرس */}
      <footer className="bg-amber-50 p-8 md:p-12 rounded-[3rem] border-2 border-amber-100 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 text-8xl opacity-5 select-none">💡</div>
        <h3 className="text-2xl font-black text-amber-900 mb-6 flex items-center gap-2">
           الخلاصة والدروس المستفادة:
        </h3>
        <p className="text-xl leading-relaxed font-medium text-amber-900/80 italic">
          ثورة 1919 لم تحقق الاستقلال الكامل الفوري بسبب "التحفظات"، لكنها كانت نقطة التحول الكبرى؛ فمن رحمها وُلد الدستور والبرلمان والوعي السياسي الذي قاد مصر في النهاية إلى الجلاء التام.
        </p>
      </footer>
    </article>
  );
}