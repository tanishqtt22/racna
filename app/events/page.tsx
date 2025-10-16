'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react'

export default function EventsPage() {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Blood Donation Drive',
      date: '2024-12-15',
      time: '9:00 AM - 4:00 PM',
      location: 'Nashik Airport Community Center',
      description: 'Join us for our monthly blood donation drive. Help save lives in our community.',
      image: '/images/blood-donation.jpg',
      attendees: '50+ expected',
      category: 'Community Service'
    },
    {
      id: 2,
      title: 'Environmental Awareness Campaign',
      date: '2024-12-22',
      time: '7:00 AM - 12:00 PM',
      location: 'City Gardens, Nashik',
      description: 'Tree plantation drive and environmental awareness session for local schools.',
      image: '/images/environment.jpg',
      attendees: '100+ expected',
      category: 'Environment'
    },
    {
      id: 3,
      title: 'New Year Fellowship Meeting',
      date: '2025-01-01',
      time: '6:00 PM - 9:00 PM',
      location: 'Club Venue',
      description: 'Welcome the new year with fellow Rotaractors. Food, games, and networking.',
      image: '/images/fellowship.jpg',
      attendees: '80+ expected',
      category: 'Fellowship'
    }
  ]

  const pastEvents = [
    {
      id: 4,
      title: 'Digital Literacy Workshop',
      date: '2024-11-15',
      location: 'Senior Citizens Center',
      description: 'Taught basic computer skills to 40+ senior citizens.',
      image: '/images/digital-literacy.jpg',
      attendees: '45 attended',
      category: 'Education'
    },
    {
      id: 5,
      title: 'Health Camp',
      date: '2024-10-20',
      location: 'Rural Village, Nashik',
      description: 'Free medical checkups and medicine distribution.',
      image: '/images/health-camp.jpg',
      attendees: '200+ attended',
      category: 'Health'
    },
    {
      id: 6,
      title: 'Leadership Workshop',
      date: '2024-09-30',
      location: 'Conference Hall',
      description: 'Professional development workshop on leadership skills.',
      image: '/images/leadership-workshop.jpg',
      attendees: '35 attended',
      category: 'Professional Development'
    }
  ]

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }
    return new Date(dateString).toLocaleDateString('en-IN', options)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'Community Service': 'bg-blue-100 text-blue-800',
      'Environment': 'bg-green-100 text-green-800',
      'Fellowship': 'bg-purple-100 text-purple-800',
      'Education': 'bg-yellow-100 text-yellow-800',
      'Health': 'bg-red-100 text-red-800',
      'Professional Development': 'bg-indigo-100 text-indigo-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-white section-padding">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Club <span className="text-primary-600">Events</span>
            </h1>
            <p className="text-lg text-secondary-700 max-w-2xl mx-auto">
              Stay updated with our latest events, community service projects, and fellowship activities. 
              Join us in making a positive impact!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-secondary-900 mb-4 flex items-center">
              <Calendar className="w-8 h-8 text-primary-600 mr-3" />
              Upcoming Events
            </h2>
            <p className="text-secondary-600 mb-8">
              Don't miss out on these exciting upcoming events and activities!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative w-full h-48 -mt-6 -mx-6 mb-4 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R7k6KOhzuA="
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {event.title}
                </h3>

                <div className="space-y-2 mb-4 text-sm text-secondary-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary-600" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-primary-600" />
                    {event.time}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-primary-600" />
                    {event.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-primary-600" />
                    {event.attendees}
                  </div>
                </div>

                <p className="text-secondary-700 mb-4 text-sm leading-relaxed">
                  {event.description}
                </p>

                <button className="w-full btn-primary text-sm flex items-center justify-center group-hover:bg-primary-700 transition-colors duration-200">
                  Register Now <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="section-padding bg-secondary-50">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Past Events & Activities
            </h2>
            <p className="text-secondary-600 mb-8">
              Take a look at some of our recent successful events and their impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group overflow-hidden"
              >
                <div className="relative w-full h-40 -mt-6 -mx-6 mb-4 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R7k6KOhzuA="
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {event.title}
                </h3>

                <div className="space-y-1 mb-3 text-sm text-secondary-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary-600" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-primary-600" />
                    {event.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-primary-600" />
                    {event.attendees}
                  </div>
                </div>

                <p className="text-secondary-700 text-sm leading-relaxed">
                  {event.description}
                </p>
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
              Want to Join Our Events?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Become a member and be part of all our exciting events and community service projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Join Our Club
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}