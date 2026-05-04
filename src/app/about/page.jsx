export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
          {/* Header with Logos */}
          <div className="bg-[#f8cdcd] p-12 text-white">
            <div className="flex flex-wrap justify-between items-center mb-10 gap-8">
              <img 
              src="/images/20.jpeg"
               alt="جامعة عين شمس" className="h-28 rounded-lg bg-white p-2" />
              <img 
              src="/images/15.jpeg" 
               alt="قسم تكنولوجيا التعليم" className="h-28 rounded-lg bg-blue-100 p-2" />
            </div>
            <h1 className="text-4xl font-blue text-center mb-2 italic">ثورة 1919: مشروع تعليمي تفاعلي</h1>
            <p className="text-center text-[#8b1414] text-xl font-medium">كلية التربية - جامعة عين شمس</p>
          </div>

          <div className="p-12 space-y-16">
            {/* Personal Info Grid */}
            <section className="grid md:grid-cols-2 gap-12 bg-slate-50 p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#c5a059]/10 rounded-bl-full"></div>
              <div>
                <h3 className="text-2xl font-bold text-[#82a7e2] mb-6 border-r-4 border-[#c5a059] pr-4 italic">بيانات الطالب</h3>
                <ul className="space-y-4 text-lg">
                  <li><span className="text-slate-400">الاسم:</span> <span className="font-bold">سلوى أشرف سعيد محمد</span></li>
                  <li><span className="text-slate-400">الصف:</span> <span className="font-bold">الثالث الثانوي</span></li>
                  <li><span className="text-slate-400">القسم:</span> <span className="font-bold">تكنولوجيا التعليم</span></li>
                  <li><span className="text-slate-400">الشعبة:</span> <span className="font-bold">معلم حاسب</span></li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#244352] mb-6 border-r-4 border-[#b98b34] pr-4 italic">تحت إشراف</h3>
                <ul className="space-y-4 text-lg">
                  <li className="flex items-center gap-2">🔹 أ.د/ امل حسان</li>
                  <li className="flex items-center gap-2">🔹 أ.د/ محمد عادل</li>
                </ul>
              </div>
            </section>

            {/* Objectives */}
            <section>
              <h2 className="text-3xl font-blue text-[#ce7979] mb-10 flex items-center gap-4 italic underline decoration-[#f5f5f5] decoration-4 underline-offset-8">
                الهدف العام والأهداف الإجرائية
              </h2>
              <div className="mb-10 p-6 bg-blue-500 text-blue-200 rounded-2xl italic">
                "التعرّف على ثورة 1919 كحركة قومية شاملة، وفهم أسبابها ونتائجها وتأثيرها في الحياة السياسية واستقلال مصر."
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "أهداف معرفية", items: ["تعريف الثورة تاريخياً", "التمييز بين الأسباب", "توضيح النتائج السياسية"] },
                  { title: "أهداف مهارية", items: ["ترتيب الأحداث زمنياً", "الربط التحليلي للأسباب", "تفسير دور الشخصيات"] },
                  { title: "أهداف وجدانية", items: ["تقدير كفاح الشعب", "تعزيز الانتماء الوطني", "إدراك دور المرأة"] }
                ].map((obj, i) => (
                  <div key={i} className="border-2 border-slate-100 p-8 rounded-3xl hover:border-[#f3cd64] transition-all group">
                    <h4 className="font-black text-xl mb-4 text-[#3e72c5] group-hover:text-[#4596be] italic">{obj.title}</h4>
                    <ul className="space-y-3 text-slate-600">
                      {obj.items.map((li, j) => <li key={j} className="flex items-start gap-2"><span>•</span> {li}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}