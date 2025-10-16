'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Mail, Phone, Linkedin, Award, Users, Calendar } from 'lucide-react'

export default function BoardPage() {
  const boardMembers = [
    {
      name: 'Priya Sharma',
      position: 'President',
      term: '2024-25',
      bio: 'Software Engineer with 5 years of experience leading community development projects.',
      email: 'president@rotaractnashikairport.org',
      phone: '+91 98765 12345',
      linkedin: 'https://linkedin.com/in/priya-sharma',
      image: '/images/board/president.jpg',
      achievements: ['District Excellence Award 2023', 'Community Leadership Certificate']
    },
    {
      name: 'Rajesh Patil',
      position: 'Vice President',
      term: '2024-25',
      bio: 'Marketing professional passionate about youth development and environmental initiatives.',
      email: 'vp@rotaractnashikairport.org',
      phone: '+91 98765 12346',
      linkedin: 'https://linkedin.com/in/rajesh-patil',
      image: '/images/board/vp.jpg',
      achievements: ['Outstanding Service Award 2023', 'Environmental Champion']
    },
    {
      name: 'Sneha Deshmukh',
      position: 'Secretary',
      term: '2024-25',
      bio: 'HR Specialist focusing on community outreach and member engagement programs.',
      email: 'secretary@rotaractnashikairport.org',
      phone: '+91 98765 12347',
      linkedin: 'https://linkedin.com/in/sneha-deshmukh',
      image: '/images/board/secretary.jpg',
      achievements: ['Best Secretary Award 2023', 'Community Engagement Excellence']
    },
    {
      name: 'Amit Kumar',
      position: 'Treasurer',
      term: '2024-25',
      bio: 'Finance professional ensuring transparent financial management and project funding.',
      email: 'treasurer@rotaractnashikairport.org',
      phone: '+91 98765 12348',
      linkedin: 'https://linkedin.com/in/amit-kumar',
      image: '/images/board/treasurer.jpg',
      achievements: ['Financial Excellence Award 2023', 'Transparency Leader']
    },
    {
      name: 'Kavya Joshi',
      position: 'Sergeant-at-Arms',
      term: '2024-25',
      bio: 'Event management expert coordinating club meetings and special events.',
      email: 'saa@rotaractnashikairport.org',
      phone: '+91 98765 12349',
      linkedin: 'https://linkedin.com/in/kavya-joshi',
      image: '/images/board/saa.jpg',
      achievements: ['Event Excellence Award 2023', 'Team Coordination Champion']
    },
    {
      name: 'Rohit Mehta',
      position: 'Public Relations Chair',
      term: '2024-25',
      bio: 'Digital marketing specialist managing club communications and social media presence.',
      email: 'pr@rotaractnashikairport.org',
      phone: '+91 98765 12350',
      linkedin: 'https://linkedin.com/in/rohit-mehta',
      image: '/images/board/pr.jpg',
      achievements: ['Communication Excellence Award 2023', 'Digital Innovation Leader']
    }
  ]

  const committees = [
    {
      name: 'Community Service',
      chair: 'Anita Rao',
      members: 12,
      focus: 'Health camps, education support, rural development'
    },
    {
      name: 'Environment',
      chair: 'Vikram Singh',
      members: 8,
      focus: 'Tree plantation, clean-up drives, awareness campaigns'
    },
    {
      name: 'Youth Development',
      chair: 'Pooja Agarwal',
      members: 10,
      focus: 'Leadership training, skill development, mentorship'
    },
    {
      name: 'Fellowship',
      chair: 'Suresh Gupta',
      members: 15,
      focus: 'Social events, team building, member engagement'
    }
  ]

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
              Our <span className="text-primary-600">Board</span> Members
            </h1>
            <p className="text-lg text-secondary-700 max-w-2xl mx-auto">
              Meet the dedicated leaders who guide our club's mission and drive our community service initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Board Members Grid */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R7k6KOhzuA="
                  />
                </div>

                <h3 className="text-xl font-bold text-secondary-900 mb-1">
                  {member.name}
                </h3>
                
                <div className="mb-3">
                  <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium mb-1">
                    {member.position}
                  </span>
                  <p className="text-sm text-secondary-600">Term: {member.term}</p>
                </div>

                <p className="text-secondary-700 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Achievements */}
                <div className="mb-4">
                  <div className="flex items-center justify-center mb-2">
                    <Award className="w-4 h-4 text-primary-600 mr-2" />
                    <span className="text-sm font-medium text-secondary-700">Achievements</span>
                  </div>
                  <div className="space-y-1">
                    {member.achievements.map((achievement, i) => (
                      <div key={i} className="text-xs text-secondary-600 bg-secondary-50 px-2 py-1 rounded">
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Icons */}
                <div className="flex justify-center space-x-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="w-8 h-8 bg-primary-100 hover:bg-primary-600 rounded-full flex items-center justify-center text-primary-600 hover:text-white transition-colors duration-200"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="w-8 h-8 bg-primary-100 hover:bg-primary-600 rounded-full flex items-center justify-center text-primary-600 hover:text-white transition-colors duration-200"
                    title="Phone"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-primary-100 hover:bg-primary-600 rounded-full flex items-center justify-center text-primary-600 hover:text-white transition-colors duration-200"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Committees Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-width">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Committees
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Our work is organized through specialized committees, each focusing on different aspects of community service and club development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {committees.map((committee, index) => (
              <motion.div
                key={committee.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-bold text-secondary-900 mb-3">
                  {committee.name} Committee
                </h3>
                
                <div className="flex items-center mb-2 text-sm text-secondary-700">
                  <Users className="w-4 h-4 text-primary-600 mr-2" />
                  <span className="font-medium">Chair:</span>
                  <span className="ml-1">{committee.chair}</span>
                </div>
                
                <div className="flex items-center mb-4 text-sm text-secondary-700">
                  <Calendar className="w-4 h-4 text-primary-600 mr-2" />
                  <span className="font-medium">Members:</span>
                  <span className="ml-1">{committee.members}</span>
                </div>

                <p className="text-secondary-700 text-sm leading-relaxed">
                  <span className="font-medium">Focus Areas:</span> {committee.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-secondary-900 mb-6">
                Our Leadership Philosophy
              </h2>
              <div className="space-y-4 text-secondary-700">
                <p>
                  <strong>Servant Leadership:</strong> We believe in leading by example, putting service above self, 
                  and empowering others to reach their potential.
                </p>
                <p>
                  <strong>Collaborative Approach:</strong> Our board works as a unified team, leveraging each member's 
                  unique skills and perspectives to achieve common goals.
                </p>
                <p>
                  <strong>Transparency:</strong> We maintain open communication with all members and ensure 
                  accountability in all our decisions and actions.
                </p>
                <p>
                  <strong>Innovation:</strong> We embrace new ideas and creative solutions to address community 
                  challenges and enhance member engagement.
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
                  src="/images/board-meeting.jpg"
                  alt="Board Meeting"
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
              Interested in Leadership?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join our club and develop your leadership skills. Future board positions are available for committed members!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Become a Member
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}