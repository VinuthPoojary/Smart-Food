import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Utensils,
  Heart,
  Truck,
  ArrowRight,
  Users,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiveMap } from '@/components/ui/custom/LiveMap';
import { impactStats, testimonials } from '@/data/mockData';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K+';
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-100 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-lime-100 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Now in 12 cities
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
              >
                Turn surplus
                <br />
                into <span className="text-emerald-600">sustenance</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-gray-600 mb-8 max-w-lg"
              >
                A simple way for restaurants to donate food, NGOs to claim it, and volunteers to coordinate delivery.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 mb-6"
              >
                <Button
                  onClick={() => navigate('/auth')}
                  className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-full px-8 py-6 text-base group"
                >
                  Create free account
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-full px-8 py-6 text-base border-gray-300"
                >
                  Learn how it works
                </Button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-sm text-gray-500"
              >
                No setup fees. Cancel anytime.
              </motion.p>
            </motion.div>

            {/* Right Content - Hero Image Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop"
                  alt="Food donation"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                
                {/* Floating Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Meals rescued today</p>
                      <p className="text-2xl font-bold text-emerald-600">2,847</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-emerald-600" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-lime-300 rounded-full opacity-60 blur-xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-emerald-300 rounded-full opacity-40 blur-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">How It Works</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Donate. Claim. Deliver.
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* Donor Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[28px] border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-14 bg-lime-400 flex items-center px-6">
                <Utensils className="w-5 h-5 text-gray-900 mr-3" />
                <span className="font-semibold text-gray-900">Restaurant</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Restaurants list surplus</h3>
                <p className="text-gray-600 mb-4">
                  Snap a photo, set a pickup window, and publish to nearby NGOs.
                </p>
                <a href="#" className="text-emerald-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  See donor features <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* NGO Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[28px] border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-14 bg-blue-500 flex items-center px-6">
                <Heart className="w-5 h-5 text-white mr-3" />
                <span className="font-semibold text-white">NGO</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">NGOs claim meals</h3>
                <p className="text-gray-600 mb-4">
                  Browse what's available, filter by dietary needs, and confirm pickup.
                </p>
                <a href="#" className="text-emerald-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  See NGO features <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Volunteer Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[28px] border border-gray-100 shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-14 bg-teal-500 flex items-center px-6">
                <Truck className="w-5 h-5 text-white mr-3" />
                <span className="font-semibold text-white">Volunteer</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Volunteers route pickups</h3>
                <p className="text-gray-600 mb-4">
                  Accept tasks, follow suggested routes, and confirm delivery.
                </p>
                <a href="#" className="text-emerald-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  See volunteer features <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Live Map Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <LiveMap height="450px" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">Live Coordination</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-6">
                See rescue requests as they happen
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  'Live map of available surplus',
                  'Expiry-aware urgency badges',
                  'Route-optimized handoffs',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => navigate('/auth')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-6"
              >
                Explore the map
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">Our Impact</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Making a difference together
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Meals Rescued */}
            <motion.div
              variants={fadeInUp}
              className="bg-emerald-500 rounded-[28px] p-8 text-white"
            >
              <div className="h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <p className="text-5xl font-bold mb-2">{formatNumber(impactStats.totalMealsRescued)}</p>
              <p className="text-emerald-100 text-lg">Meals rescued</p>
              <p className="text-emerald-100 text-sm mt-2">And counting every day</p>
            </motion.div>

            {/* Active Donors */}
            <motion.div
              variants={fadeInUp}
              className="bg-lime-400 rounded-[28px] p-8 text-gray-900"
            >
              <div className="h-12 bg-lime-500 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <p className="text-5xl font-bold mb-2">{formatNumber(impactStats.activeDonors)}</p>
              <p className="text-gray-700 text-lg">Active donors</p>
              <p className="text-gray-600 text-sm mt-2">Restaurants giving back</p>
            </motion.div>

            {/* Volunteer Drivers */}
            <motion.div
              variants={fadeInUp}
              className="bg-orange-400 rounded-[28px] p-8 text-white"
            >
              <div className="h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <p className="text-5xl font-bold mb-2">{formatNumber(impactStats.volunteerDrivers)}</p>
              <p className="text-orange-100 text-lg">Volunteer drivers</p>
              <p className="text-orange-100 text-sm mt-2">Heroes on the road</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
              Built with the community
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={fadeInUp}
                className="bg-white rounded-[28px] p-6 shadow-lg"
              >
                <div className={`h-12 rounded-xl flex items-center px-4 mb-6 ${
                  index === 0 ? 'bg-emerald-100' : index === 1 ? 'bg-blue-100' : 'bg-lime-100'
                }`}>
                  <Star className={`w-5 h-5 ${
                    index === 0 ? 'text-emerald-600' : index === 1 ? 'text-blue-600' : 'text-lime-600'
                  }`} />
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}, {testimonial.organization}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[32px] overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop"
                  alt="Volunteers"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
              </div>
              <div className="bg-emerald-500 p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Ready to rescue food?
                </h2>
                <p className="text-emerald-100 text-lg mb-8">
                  Join donors, NGOs, and volunteers making cities cleaner and kinder.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() => navigate('/auth')}
                    className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-full px-8 py-6"
                  >
                    Create free account
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 rounded-full px-8 py-6"
                  >
                    Talk to our team
                  </Button>
                </div>
                <p className="text-emerald-100 text-sm mt-4">Setup takes 5 minutes.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">
                  SmartFood<span className="text-emerald-400">Relief</span>
                </span>
              </div>
              <p className="text-gray-400">Turn surplus into sustenance.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            © 2024 SmartFood Relief. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
