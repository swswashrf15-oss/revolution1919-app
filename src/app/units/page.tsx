export default function UnitsPage() {
  const unit2Lessons = [
    { id: 1, title: "الدرس 1: الشرارة الأولى للثورة", path: "/units2/lesson1" },
    { id: 2, title: "الدرس 2: أحداث الثورة 1919", path: "/units2/lesson2" },
    { id: 3, title: "الدرس 3: مظاهر الثورة وتنظيمها", path: "/units2/lesson3" },
    { id: 4, title: "الدرس 4: دور المرأة في الثورة", path: "/units2/lesson4" },
    { id: 5, title: "الدرس 5: نتائج الثورة وتصريح 1922", path: "/units2/lesson5" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4" dir="rtl">
      <div className="container mx-auto max-w-6xl text-right">
        <h2 className="text-5xl font-black mb-16 text-center text-slate-900 tracking-tight">
          منهج ثورة 1919 <span className="text-oklch(50.5%0.213 27.518)">المطوّر</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-10">
          {/* Unit 1 */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border-r-[6px] border-blue-500 hover:shadow-xl transition-all overflow-hidden flex flex-col">
            {/* 1. Header Image */}
            <div className="h-40 w-full overflow-hidden">
              <img 
               src="/images/13.jpeg"
                alt="خلفيات الثورة" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-black mb-6 text-blue-900 flex items-center gap-2">
                <span className="text-3xl">📜</span> الوحدة الاولي: خلفيات وأسباب الثورة
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "الدرس 1: طبيعة الاحتلال", path: "/units1/lesson1" },
                  { title: "الدرس 2: تأثير الحرب العالمية", path: "/units1/lesson2" },
                  { title: "الدرس 3: الحركة الوطنية", path: "/units1/lesson3" }
                ].map((lesson, index) => (
                  <li key={index}>
                    {/* 3. Link changed to Button with background */}
                    <a href={lesson.path} className="flex items-center justify-between group bg-gray-50 hover:bg-blue-600 p-4 rounded-2xl transition-colors">
                      <div className="flex items-center">
                        <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-100 text-oklc-600 font-bold ml-3 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                          {index + 1}
                        </span>
                        <span className="text-lg font-bold text-gray-700 group-hover:text-white transition-colors">
                          {lesson.title}
                        </span>
                      </div>
                      <span className="text-blue-400 group-hover:text-white transition-colors">←</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Unit 2 */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border-r-[6px] border-green-500 hover:shadow-xl transition-all overflow-hidden flex flex-col">
            {/* 1. Header Image */}
            <div className="h-40 w-full overflow-hidden">
              <img 
                src="/images/1.jpeg"
                alt="أحداث الثورة" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-black mb-6 text-green-900 flex items-center gap-2">
                <span className="text-3xl">🌍</span> الوحدة الثانيه الثورة كحركة شعبية
              </h3>
              <ul className="space-y-4">
                {unit2Lessons.map((lesson) => (
                  <li key={lesson.id}>
                    {/* 3. Link changed to Button with background */}
                    <a href={lesson.path} className="flex items-center justify-between group bg-gray-50 hover:bg-green-600 p-4 rounded-2xl transition-colors">
                      <div className="flex items-center">
                        <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-green-100 text-green-600 font-bold ml-3 group-hover:bg-green-500 group-hover:text-white transition-colors">
                          {lesson.id}
                        </span>
                        <span className="text-lg font-bold text-gray-700 group-hover:text-white transition-colors">
                          {lesson.title}
                        </span>
                      </div>
                      <span className="text-green-400 group-hover:text-white transition-colors">←</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-gray-50">
                 <span className="inline-block bg-green-100 text-green-700 text-xs font-black px-3 py-1 rounded-full uppercase">5 دروس مكتملة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}