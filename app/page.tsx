import Link from 'next/link';
import Image from 'next/image';
import { Home, Sparkles, Building2, Car, Shield, Clock, Award } from 'lucide-react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F2FBF7]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-12">
            <div className="max-w-3xl">
              <h1 className="text-5xl font-extrabold text-[#1F1F1F] sm:text-6xl leading-tight">
                Transform Your Space with Our Cleaning Expertise
              </h1>
              <p className="mt-6 text-lg text-[#5F6B6A] leading-relaxed">
                Trust us to create a fresh, welcoming environment for you and your family, with attention to every detail. Professional cleaning services for homes, offices, and more.
              </p>
              <div className="mt-8">
                <Link
                  href="/getquote"
                  className="inline-flex items-center px-8 py-3 bg-[#D9F7E8] text-[#0F3D3A] text-base font-bold rounded-lg hover:bg-[#C7F0DF] transition-all shadow-lg"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
          
          {/* Full Width Image */}
          <div className="relative w-full">
            <Image 
              src="/Heroimage.png"
              alt="Professional HVAC Installation"
              width={1400}
              height={700}
              className="rounded-2xl shadow-2xl w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#1F1F1F]">Our Services</h2>
            <p className="mt-4 text-xl text-[#5F6B6A]">
              Professional cleaning solutions for every space
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-[#F2FBF7] p-8 rounded-xl hover:shadow-xl transition-shadow border border-[#E3EAE8]">
              <div className="flex justify-center mb-6">
                <div className="bg-[#0F3D3A] p-4 rounded-full">
                  <Home className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#1F1F1F] text-center mb-4">
                House Cleaning
              </h3>
              <p className="text-[#5F6B6A] text-center leading-relaxed">
                Trust us to create a fresh, welcoming environment for you and your family, with attention to every detail.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-[#F2FBF7] p-8 rounded-xl hover:shadow-xl transition-shadow border border-[#E3EAE8]">
              <div className="flex justify-center mb-6">
                <div className="bg-[#0F3D3A] p-4 rounded-full">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#1F1F1F] text-center mb-4">
                Ironing
              </h3>
              <p className="text-[#5F6B6A] text-center leading-relaxed">
                We handle all garments with care, ensuring crisp, wrinkle-free results that make outfits look their best.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-[#F2FBF7] p-8 rounded-xl hover:shadow-xl transition-shadow border border-[#E3EAE8]">
              <div className="flex justify-center mb-6">
                <div className="bg-[#0F3D3A] p-4 rounded-full">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#1F1F1F] text-center mb-4">
                Office Cleaning
              </h3>
              <p className="text-[#5F6B6A] text-center leading-relaxed">
                From regular tidying to detailed deep cleans, we ensure every area is spotless and well-organized.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-[#F2FBF7] p-8 rounded-xl hover:shadow-xl transition-shadow border border-[#E3EAE8]">
              <div className="flex justify-center mb-6">
                <div className="bg-[#0F3D3A] p-4 rounded-full">
                  <Car className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#1F1F1F] text-center mb-4">
                Car Washing
              </h3>
              <p className="text-[#5F6B6A] text-center leading-relaxed">
                We provide thorough exterior and interior cleaning, removing dirt and streaks to give your car a polished look.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-[#F2FBF7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 md:order-1">
              <Image 
                src="/Image2.png"
                alt="Professional Cleaning Service"
                width={600}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold text-[#1F1F1F] mb-6">Why Choose Clean-X?</h2>
              <p className="text-xl text-[#0F3D3A] font-semibold mb-10">
                Reliable. Professional. Spotless.
              </p>

              <div className="space-y-8">
                {/* Reason 1 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-[#BFECDC] p-3 rounded-full">
                      <Clock className="w-8 h-8 text-[#0F3D3A]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">
                      Flexible Scheduling
                    </h3>
                    <p className="text-[#5F6B6A] leading-relaxed">
                      We work around your schedule. Book appointments that fit your busy lifestyle, with same-day service available.
                    </p>
                  </div>
                </div>

                {/* Reason 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-[#BFECDC] p-3 rounded-full">
                      <Award className="w-8 h-8 text-[#0F3D3A]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">
                      Experienced Team
                    </h3>
                    <p className="text-[#5F6B6A] leading-relaxed">
                      Our cleaning professionals are thoroughly trained, background-checked, and dedicated to excellence.
                    </p>
                  </div>
                </div>

                {/* Reason 3 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-[#BFECDC] p-3 rounded-full">
                      <Shield className="w-8 h-8 text-[#0F3D3A]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">
                      Satisfaction Guaranteed
                    </h3>
                    <p className="text-[#5F6B6A] leading-relaxed">
                      We stand behind our work with a 100% satisfaction guarantee. If you're not happy, we'll make it right.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-[#0F3D3A] to-[#0F3D3A] rounded-2xl shadow-2xl overflow-hidden">
          <div className="px-6 py-16 sm:px-12 sm:py-20 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready for a Spotless Space?
            </h2>
            <p className="text-xl text-white/95 mb-10 max-w-2xl mx-auto">
              Experience the difference professional cleaning makes. Contact us today for a free quote.
            </p>
            <Link
              href="/getquote"
              className="inline-block px-10 py-4 bg-[#D9F7E8] text-[#0F3D3A] text-lg font-bold rounded-lg hover:bg-[#C7F0DF] transition-all shadow-lg"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
