import Link from 'next/link';
import Image from 'next/image';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b border-[#E3EAE8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <Image 
                src="/Clean-x logo.webp"
                alt="Clean-X Cleaning Services" 
                width={500} 
                height={167}
                className="h-12 w-auto"
                priority
              />
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <Link href="/" className="text-[#5F6B6A] hover:text-[#0F3D3A] px-3 py-2 text-sm font-medium">
                Home
              </Link>
              <Link href="/about" className="text-[#5F6B6A] hover:text-[#0F3D3A] px-3 py-2 text-sm font-medium">
                About
              </Link>
              <Link href="/getquote" className="bg-[#D9F7E8] text-[#0F3D3A] hover:bg-[#C7F0DF] px-6 py-2 rounded-md text-sm font-semibold transition-colors">
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
