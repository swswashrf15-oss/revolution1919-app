import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#fdfaf1] text-[#2c2c2c] antialiased">
        <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#8b0000] rounded-lg flex items-center justify-center text-white font-bold">١٩</div>
            <span className="text-xl font-bold text-[#8b0000]">ثورة 1919</span>
          </div>
          <div className="flex gap-6 font-medium">
            <a href="/" className="hover:text-[#8b0000]">الرئيسية</a>
            <a href="/units" className="hover:text-[#8b0000]">الوحدات</a>
            <a href="/exam" className="hover:text-[#8b0000]">الاختبار</a>
            <a href="/about" className="hover:text-[#8b0000]">عن المشروع</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}