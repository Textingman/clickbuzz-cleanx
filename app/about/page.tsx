import Link from 'next/link';
import { Shield, Target, Users, Zap } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F4F3EF] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
              About Clean-X
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in delivering exceptional cleaning service that exceeds expectations. Quality isn't just what we do—it's who we are.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-4">
              At Clean-X, we're committed to providing professional cleaning services that make a real difference in our customers' lives. We understand that a clean space isn't just about appearance—it's about creating a healthy, welcoming environment where you can thrive.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              Every cleaning project we undertake is an opportunity to demonstrate our dedication to excellence, reliability, and customer satisfaction. We use eco-friendly products and proven techniques to deliver outstanding results.
            </p>
            <p className="text-lg text-gray-600">
              Our goal is simple: to be the cleaning service provider you can count on, every single time.
            </p>
          </div>
          <div className="bg-[#F0F9F4] rounded-2xl p-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Target className="w-8 h-8 text-[#B7E87B]" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Excellence in Every Detail</h3>
                  <p className="text-gray-600">
                    We believe that quality cleaning starts with attention to detail and a commitment to doing things right.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Shield className="w-8 h-8 text-[#B7E87B]" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Trust & Reliability</h3>
                  <p className="text-gray-600">
                    Your trust is earned through consistent, dependable cleaning service that meets and exceeds expectations.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Zap className="w-8 h-8 text-[#B7E87B]" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Responsive Service</h3>
                  <p className="text-gray-600">
                    We're here when you need us, with flexible scheduling and efficient service delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Clean-X</h2>
          <p className="text-xl text-gray-600">
            Our commitment to quality cleaning sets us apart
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#B7E87B]" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Satisfaction Guaranteed</h3>
            <p className="text-gray-600">
              We stand behind our work with a 100% satisfaction guarantee on all cleaning services.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-[#B7E87B]" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Experienced Team</h3>
            <p className="text-gray-600">
              Our cleaning professionals are thoroughly trained, background-checked, and dedicated to excellence.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-[#B7E87B]" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Scheduling</h3>
            <p className="text-gray-600">
              We work around your schedule with convenient appointment times and same-day service available.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-[#B7E87B]" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Eco-Friendly Products</h3>
            <p className="text-gray-600">
              We use environmentally safe cleaning products that are effective and safe for your family and pets.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#1F7A8C] via-[#2493A3] to-[#B7E87B] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for a Spotless Space?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join the customers who trust Clean-X for professional, reliable cleaning service.
          </p>
          <Link
            href="/getquote"
            className="inline-block px-8 py-4 bg-white text-[#1F7A8C] text-lg font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors shadow-lg"
          >
            Get Quote
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
