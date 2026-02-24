import { Metadata } from 'next';
import Link from 'next/link';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About OilGasRE - Energy Intelligence Platform',
  description: 'Learn about OilGasRE, your comprehensive source for oil, gas, and renewable energy intelligence.',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About OilGasRE</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Empowering energy professionals with real-time intelligence on oil, gas, and renewable energy markets
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-4">
              OilGasRE was founded with a clear purpose: to provide energy professionals with comprehensive, timely, and actionable intelligence on the rapidly evolving energy landscape.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              In an era of unprecedented energy transition, understanding the intersection of traditional fossil fuels and emerging renewable technologies is crucial. We bridge this gap by delivering in-depth analysis, breaking news, and expert insights across the entire energy spectrum.
            </p>
            <p className="text-lg text-gray-600">
              Our platform serves thousands of energy analysts, traders, policymakers, and industry leaders who rely on our intelligence to make informed decisions in today&apos;s complex energy markets.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Focused Coverage</h3>
              <p className="text-gray-600">Comprehensive energy sector analysis</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <Users className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Network</h3>
              <p className="text-gray-600">Global network of energy analysts</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-6">
              <Award className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Source</h3>
              <p className="text-gray-600">Industry-leading accuracy and credibility</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-6">
              <TrendingUp className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Forward-Looking</h3>
              <p className="text-gray-600">Future-focused energy insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Accuracy',
                description: 'We prioritize factual reporting and rigorous analysis to ensure our readers receive reliable information.',
              },
              {
                title: 'Independence',
                description: 'Our editorial team operates independently, providing unbiased coverage free from commercial influence.',
              },
              {
                title: 'Innovation',
                description: 'We continuously evolve our platform and coverage to meet the changing needs of the energy sector.',
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Daily Readers', value: '500K+' },
            { label: 'Countries Reached', value: '150+' },
            { label: 'Expert Contributors', value: '200+' },
            { label: 'Articles Published', value: '10K+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Stay informed about the future of energy with OilGasRE
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-blue-800/50 backdrop-blur text-white border-2 border-white rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
