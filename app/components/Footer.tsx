import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0F3D3A] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Clean-X</h3>
            <p className="text-[#9AA5A3]">
              Professional cleaning services you can trust.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-[#9AA5A3] hover:text-[#D9F7E8]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#9AA5A3] hover:text-[#D9F7E8]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#9AA5A3] hover:text-[#D9F7E8]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-[#9AA5A3] mb-2">
              13727 Office Park Drive
            </p>
            <p className="text-[#9AA5A3] mb-2">
              Houston, TX - 77070
            </p>
            <p className="text-[#9AA5A3] mb-2">
              +1 (866) 210-5265
            </p>
            <p className="text-[#9AA5A3]">
              info@clean-x.com
            </p>
          </div>
        </div>
        <div className="border-t border-[#5F6B6A] mt-8 pt-8 text-center text-[#9AA5A3]">
          <p>&copy; 2025 Clean-X. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
