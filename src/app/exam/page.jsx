"use client";
import { useState, useEffect } from 'react';

const questions = [
    { q: "تم نفي سعد زغلول ورفاقه في المرة الأولى إلى جزيرة:", a: ["قبرص", "مالطا", "سيشيل", "كريت"], correct: 1 },
    { q: "ركز الاحتلال البريطاني على زراعة محصول واحد لخدمة مصانعه وهو:", a: ["القمح", "الذرة", "القطن", "الأرز"], correct: 2 },
    { q: "من أبرز مظاهر الثورة التي أربكت الاحتلال:", a: ["الاستسلام", "المظاهرات وقطع خطوط السكك الحديدية", "التعاون السياسي", "الهجرة خارج البلاد"], correct: 1 },
    { q: "أعلنت بريطانيا إلغاء السيادة العثمانية وفرض الحماية على مصر عام:", a: ["1906", "1910", "1914", "1922"], correct: 2 },
    { q: "قادت مظاهرات النساء في ثورة 1919 ولقبت بـ 'حرم رئيس الوفد':", a: ["هدى شعراوي", "صفية زغلول", "نبوية موسى", "ملك حفني ناصف"], correct: 1 },
    { q: "رئيس الوفد المصري الذي طالب بالسفر لمؤتمر الصلح هو:", a: ["مصطفى كامل", "سعد زغلول", "محمد فريد", "أحمد عرابي"], correct: 1 },
    { q: "انعقد مؤتمر الصلح عقب الحرب العالمية الأولى في مدينة:", a: ["لندن", "روما", "باريس", "برلين"], correct: 2 },
    { q: "نُفي سعد زغلول في المرة الثانية إلى جزيرة:", a: ["مالطا", "سيشيل", "سيلان", "سردينيا"], correct: 1 },
    { q: "صدر تصريح 28 فبراير في عام:", a: ["1919", "1920", "1922", "1923"], correct: 2 },
    { q: "من نتائج تصريح 28 فبراير إعلان مصر دولة:", a: ["محتلة", "مستقلة ذات سيادة (شكلياً)", "عثمانية", "جمهورية"], correct: 1 },
    { q: "وضعت ثورة 1919 حجر الأساس لمبدأ القومية المصرية من خلال:", a: ["تفتيت المجتمع", "الوحدة الوطنية بين المسلمين والمسيحيين", "الانعزال عن العالم", "دعم الاحتلال"], correct: 1 },
    { q: "ألغى الاحتلال البريطاني في مصر مجلس:", a: ["شورى القوانين", "مجلس الشعب", "المجلس الأعلى", "مجلس الشيوخ"], correct: 0 },
    { q: "الرئيس الأمريكي الذي أعلن مبدأ 'حق تقرير المصير' هو:", a: ["روزفلت", "ويلسون", "لينكولن", "كينيدي"], correct: 1 },
    { q: "كان الهدف الأساسي من تأليف 'الوفد المصري' هو:", a: ["جمع التبرعات", "المطالبة بالاستقلال والسفر لباريس", "تأسيس حزب سياسي", "دعم السلطان العثماني"], correct: 1 },
    { q: "أول دستور صدر في ظل الاستقلال الشكلي كان دستور عام:", a: ["1919", "1922", "1923", "1930"], correct: 2 },
    { q: "أصبح لقب حاكم مصر بعد تصريح 28 فبراير هو:", a: ["الخديوي", "السلطان", "الملك", "الرئيس"], correct: 2 },
    { q: "لجنة بريطانية جاءت لمصر لإقناع الشعب بالحماية وقوبلت بالمقاطعة:", a: ["لجنة ميلنر", "لجنة دانلوب", "لجنة كرومر", "لجنة ريفرز بيل"], correct: 0 },
    { q: "شاركت كافة فئات الشعب في الثورة، لذا وصفت بأنها ثورة:", a: ["عسكرية", "فردية", "شعبية شاملة", "خارجية"], correct: 2 },
    { q: "تشكلت أول وزارة برلمانية في تاريخ مصر عام 1924 برئاسة:", a: ["عدلي يكن", "سعد زغلول", "مصطفى النحاس", "عبد الخالق ثروت"], correct: 1 },
    { q: "قامت انجلترا بالاستيلاء على وسائل النقل في مصر خلال:", a: ["الثورة العرابية", "ثورة 1919", "الحرب العالمية الأولى", "حادثة دنشواي"], correct: 2 }
];

export default function Exam() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    const handleAnswer = (index) => {
        if (selectedAnswer !== null) return; // منع النقر المتعدد

        setSelectedAnswer(index);
        const correct = index === questions[current].correct;
        setIsCorrect(correct);

        if (correct) setScore(score + 1);

        // تأخير بسيط للانتقال للسؤال التالي لإظهار الإجابة الصحيحة
        setTimeout(() => {
            if (current < questions.length - 1) {
                setCurrent(current + 1);
                setSelectedAnswer(null);
                setIsCorrect(null);
            } else {
                setShowResult(true);
            }
        }, 1000);
    };

    const resetExam = () => {
        setCurrent(0);
        setScore(0);
        setShowResult(false);
        setSelectedAnswer(null);
        setIsCorrect(null);
    };

    return (
        <div className="min-h-screen bg-red-40 text-slate-900 flex items-center justify-center py-10 px-4 font-sans" dir="rtl">
            <div className="max-w-2xl w-full">
                {!showResult ? (
                    <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-100">
                        {/* Header Section */}
                        <div className="bg-[#b13030] p-6 text-white flex justify-between items-center">
                            <div>
                                <h1 className="text-xl font-bold text-red-900">اختبار التاريخ</h1>
                                <p className="text-sm text-slate-70">ثورة 1919 وكفاح الشعب المصري</p>
                            </div>
                            <div className="text-left">
                                <span className="text-3xl font-black text-white">{current + 1}</span>
                                <span className="text-slate-500 text-lg"> / {questions.length}</span>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-1.5 bg-slate-100">
                            <div 
                                className="h-full bg-blue-700 transition-all duration-700 ease-in-out" 
                                style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                            ></div>
                        </div>

                        <div className="p-8 md:p-10">
                            {/* Question Container */}
                            <div className="mb-10">
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-relaxed">
                                    {questions[current].q}
                                </h2>
                            </div>

                            {/* Answers Grid */}
                            <div className="space-y-4">
                                {questions[current].a.map((opt, i) => {
                                    let btnClass = "bg-slate-50 border-2 border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50";
                                    
                                    if (selectedAnswer !== null) {
                                        if (i === questions[current].correct) {
                                            btnClass = "bg-green-100 border-green-500 text-green-700";
                                        } else if (i === selectedAnswer) {
                                            btnClass = "bg-red-100 border-red-500 text-red-700";
                                        } else {
                                            btnClass = "bg-slate-50 border-slate-200 opacity-50";
                                        }
                                    }

                                    return (
                                        <button 
                                            key={i} 
                                            disabled={selectedAnswer !== null}
                                            onClick={() => handleAnswer(i)} 
                                            className={`w-full text-right p-5 rounded-2xl transition-all duration-200 font-bold text-lg flex items-center justify-between group ${btnClass}`}
                                        >
                                            <span>{opt}</span>
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedAnswer === i ? 'border-transparent' : 'border-slate-300'}`}>
                                                {selectedAnswer === i && (isCorrect ? "✓" : "✕")}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Result Card */
                    <div className="bg-white rounded-4xl shadow-2xl overflow-hidden border border-slate-100 text-center">
                        <div className={`p-10 ${score >= 15 ? 'bg-green-500' : 'bg-blue-600'} text-white`}>
                            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-5xl">
                                {score >= 15 ? "🏆" : "📝"}
                            </div>
                            <h2 className="text-3xl font-black">النتيجة النهائية</h2>
                        </div>
                        
                        <div className="p-12">
                            <div className="mb-8">
                                <span className="text-8xl font-black text-slate-800">{score}</span>
                                <span className="text-3xl text-slate-400 font-bold"> / {questions.length}</span>
                            </div>
                            
                            <p className="text-xl text-slate-600 mb-10 font-medium">
                                {score === questions.length ? "درجة كاملة! أنت مؤرخ حقيقي 🌟" : 
                                 score >= 15 ? "ممتاز! أداؤك رائع جداً." : 
                                 score >= 10 ? "جيد، يمكنك المراجعة لتحسين درجتك." : 
                                 "تحتاج لبذل مجهود أكبر في المذاكرة."}
                            </p>
                            
                            <button 
                                onClick={resetExam} 
                                className="w-full bg-[#1e293b] text-white py-5 rounded-2xl text-xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
                            >
                                إيقاظ البطل الداخلي وإعادة المحاولة ↻
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}