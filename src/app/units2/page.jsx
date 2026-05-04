import Link from 'next/link';

export default function Unit2Index() {
  const lessons = [
    { 
      id: 1, 
      title: "الشرارة الأولى للثورة", 
      path: "/units2/lesson1",
      tag: "نفي سعد زغلول",
      color: "from-orange-500 to-red-500"
    },
    { 
      id: 2, 
      title: "أحداث الثورة 1919", 
      path: "/units2/lesson2",
      tag: "المظاهرات الكبرى",
      color: "from-blue-500 to-indigo-600"
    },
    { 
      id: 3, 
      title: "مظاهر الثورة وتنظيمها", 
      path: "/units2/lesson3",
      tag: "المقاومة الشعبية",
      color: "from-green-500 to-teal-600"
    },
    { 
      id: 4, 
      title: "دور المرأة في الثورة", 
      path: "/units2/lesson4",
      tag: "نضال هدى شعراوي",
      color: "from-purple-500 to-pink-600"
    },
    { 
      id: 5, 
      title: "نتائج الثورة وتصريح 1922", 
      path: "/units2/lesson5",
      tag: "الاستقلال والدستور",
      color: "from-slate-700 to-slate-900"
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] py-16 px-4" dir="rtl">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="bg-green-100 text-blue-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 inline-block">
            الوحدة الثانية
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            الثورة كحركة <span className="text-blue-600">شعبية شاملة</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            استكشف دروس الوحدة الثانية التي تتناول انفجار الثورة شعبياً، دور الفئات المختلفة، والنتائج السياسية والدستورية التي غيرت تاريخ مصر الحديث.
          </p>
        </div>

        {/* Lessons Grid */}
        <div className="grid gap-6">
          {lessons.map((lesson) => (
            <Link 
              key={lesson.id} 
              href={lesson.path}
              className="group relative bg-white border border-slate-200 p-1 rounded-4xl hover:shadow-2xl hover:shadow-green-100 transition-all duration-500 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-center p-6 gap-6 relative z-10">
                {/* Number Badge */}
                <div className={`w-16 h-16 shrink-0 bg-linear-to-br ${lesson.color} rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg group-hover:scale-110 transition-transform`}>
                  {lesson.id}
                </div>

                {/* Content */}
                <div className="grow text-center md:text-right">
                  <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                    <h3 className="text-2xl font-black text-slate-800 group-blue:text-blue-600 transition-colors">
                      {lesson.title}
                    </h3>
                    <span className="inline-block bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-lg">
                      {lesson.tag}
                    </span>
                  </div>
                  <p className="text-slate-500 font-medium">اضغط لاستعراض محتوى الدرس والوسائط التعليمية</p>
                </div>

                {/* Arrow */}
                <div className="hidden md:block text-slate-300 blue-hover:text-green-500 group-hover:-translate-x-2.5 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
              
              {/* Hover Background Effect */}
              <div className="absolute top-0 right-0 w-32 h-full bg-slate-50 translate-x-32 group-hover:translate-x-0 transition-transform duration-500 opacity-50"></div>
            </Link>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-4 text-right">
              <div className="bg-slate-900 text-white p-3 rounded-xl font-black italic">ASU</div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-tight">إعداد الطالبة</p>
                <p className="text-xl font-black text-slate-800">سلوى أشرف سعيد</p>
              </div>
           </div>
           <Link href="/units" className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors">
              العودة للفهرس العام
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
           </Link>
        </div>
      </div>
    </div>
  );
}