'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Users, Target, Eye, Heart, Globe, Award, CheckCircle } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Service Above Self',
      description: 'We prioritize serving others and making a positive impact in our community.',
    },
    {
      icon: Users,
      title: 'Fellowship',
      description: 'Building lasting friendships and professional networks through shared experiences.',
    },
    {
      icon: Globe,
      title: 'International Understanding',
      description: 'Promoting peace and understanding across cultures and communities.',
    },
    {
      icon: Award,
      title: 'Leadership Development',
      description: 'Empowering young professionals to become effective leaders.',
    },
  ]

  const rotaractBenefits = [
    'Develop leadership and professional skills',
    'Network with like-minded young professionals',
    'Make a meaningful impact in your community',
    'Access to international exchange opportunities',
    'Professional development workshops and seminars',
    'Build lifelong friendships',
    'Recognition for service and achievements',
    'Opportunity to organize and lead projects',
  ]

  const clubHistory = [
    {
      year: '2019',
      title: 'Club Charter',
      description: 'Rotaract Club of Nashik Airport was officially chartered with 25 founding members.',
    },
    {
      year: '2020',
      title: 'First Major Project',
      description: 'Launched our first community health initiative, providing medical camps in rural areas.',
    },
    {
      year: '2021',
      title: 'Environmental Focus',
      description: 'Started the Green Nashik initiative, planting over 1,000 trees across the city.',
    },
    {
      year: '2022',
      title: 'Educational Support',
      description: 'Established scholarship program for underprivileged students.',
    },
    {
      year: '2023',
      title: 'Digital Innovation',
      description: 'Launched digital literacy programs for senior citizens and rural communities.',
    },
    {
      year: '2024',
      title: 'Expansion',
      description: 'Reached 150+ active members and completed 50+ community projects.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-white section-padding">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
                About Our <span className="text-primary-600">Rotaract Club</span>
              </h1>
              <p className="text-lg text-secondary-700 leading-relaxed mb-8">
                The Rotaract Club of Nashik Airport is a vibrant community of young leaders 
                dedicated to serving our community and developing leadership skills. As part 
                of Rotary International, we connect local action with global impact.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-1">150+</div>
                  <div className="text-sm text-secondary-600">Active Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-1">50+</div>
                  <div className="text-sm text-secondary-600">Projects Completed</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Rotaract Club Members in Action"
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R7k6KOhzuA="
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Rotaract Section */}
      <section id="what-is-rotaract" className="section-padding bg-white">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              What is Rotaract?
            </h2>
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              Rotaract is Rotary International's service club for young people ages 18 and older. 
              Rotaract clubs are either community or university based, and they're sponsored by a local Rotary club.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group"
              >
                <div className="w-16 h-16 bg-primary-100 group-hover:bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                  <value.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission-vision" className="section-padding bg-secondary-50">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Target className="w-8 h-8 text-primary-600 mr-3" />
                  <h3 className="text-2xl font-bold text-secondary-900">Our Mission</h3>
                </div>
                <p className="text-secondary-700 leading-relaxed">
                  To provide a platform for young leaders to develop their skills, serve their 
                  communities, and promote international understanding and peace. We strive to 
                  create positive change through collaborative action and sustainable projects.
                </p>
              </div>

              <div>
                <div className="flex items-center mb-4">
                  <Eye className="w-8 h-8 text-primary-600 mr-3" />
                  <h3 className="text-2xl font-bold text-secondary-900">Our Vision</h3>
                </div>
                <p className="text-secondary-700 leading-relaxed">
                  To be the leading youth service organization in Nashik, inspiring and 
                  empowering young professionals to take action and make a lasting impact 
                  in our community and beyond.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/mission-vision.jpg"
                  alt="Our Mission and Vision"
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R7k6KOhzuA="
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits of Joining */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Why Join Rotaract?
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Being part of Rotaract offers numerous opportunities for personal and professional growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rotaractBenefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 p-4 bg-secondary-50 rounded-lg"
              >
                <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0" />
                <span className="text-secondary-800">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Club History */}
      <section id="our-club" className="section-padding bg-gradient-to-br from-primary-50 to-white">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              From our humble beginnings to becoming one of the most active Rotaract clubs in the region.
            </p>
          </motion.div>

          <div className="space-y-8">
            {clubHistory.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {milestone.year}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-semibold text-secondary-900 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-secondary-700 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-width text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join Our Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Become part of a community that makes a difference. Join us in creating 
              positive change in Nashik and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Get Involved
              </a>
              <a 
                href="/board" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Meet Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}