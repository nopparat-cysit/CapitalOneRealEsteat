import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-[oklch(0.3_0.12_250)]">
              <span className="text-[oklch(0.5_0.2_25)]">Capital</span>One
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-[oklch(0.3_0.12_250)] transition-colors font-medium">
              หน้าหลัก
            </Link>
            <Link href="/properties" className="text-gray-600 hover:text-[oklch(0.3_0.12_250)] transition-colors font-medium">
              อสังหาริมทรัพย์
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-[oklch(0.3_0.12_250)] transition-colors font-medium">
              เกี่ยวกับเรา
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-[oklch(0.3_0.12_250)] transition-colors font-medium">
              ติดต่อเรา
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/contact"
              className="hidden md:inline-flex bg-[oklch(0.3_0.12_250)] text-white px-5 py-2 rounded-lg hover:bg-[oklch(0.25_0.1_250)] transition-colors font-medium"
            >
              ปรึกษาฟรี
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}