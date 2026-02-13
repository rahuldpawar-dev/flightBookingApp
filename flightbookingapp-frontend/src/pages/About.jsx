import React from 'react';
import { FaPlane, FaUsers, FaGlobe, FaAward, FaLock, FaHeart, FaRocket, FaHandshake } from 'react-icons/fa';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const About = () => {
  const stats = [
    { icon: FaUsers, number: '10M+', label: 'Happy Customers' },
    { icon: FaGlobe, number: '500+', label: 'Airlines Partners' },
    { icon: FaPlane, number: '1000+', label: 'Destinations' },
    { icon: FaAward, number: '15+', label: 'Years Experience' }
  ];

  const values = [
    {
      icon: FaLock,
      title: 'Trust & Security',
      description: 'Your safety and security are our top priorities. We use industry-leading encryption and security measures.'
    },
    {
      icon: FaHeart,
      title: 'Customer First',
      description: 'Every decision we make is centered around providing the best possible experience for our customers.'
    },
    {
      icon: FaRocket,
      title: 'Innovation',
      description: 'We continuously innovate to bring you the latest technology and features for seamless travel booking.'
    },
    {
      icon: FaHandshake,
      title: 'Reliability',
      description: 'Count on us for consistent, reliable service that you can trust for all your travel needs.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      description: 'Visionary leader with 20+ years in travel industry'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      description: 'Tech innovator passionate about user experience'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Customer Success',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      description: 'Dedicated to ensuring exceptional customer journeys'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-30"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-display">
              About <span className="gradient-text">SkyBooker</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed mb-8">
              We're on a mission to make travel accessible, affordable, and amazing for everyone. 
              Since 2009, we've been connecting travelers with their dream destinations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Our Story
              </Button>
              <Button variant="outline" size="lg">
                Join Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 font-display">
                    {stat.number}
                  </div>
                  <div className="text-lg opacity-90">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold mb-6 font-display">
                Our Journey
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded in 2009 by a team of passionate travelers, SkyBooker started with a simple idea: 
                  make flight booking as easy as ordering your morning coffee.
                </p>
                <p>
                  What began as a small startup has grown into one of the world's leading travel platforms, 
                  serving millions of customers across the globe. We've partnered with over 500 airlines 
                  to bring you the best deals and most comprehensive flight options.
                </p>
                <p>
                  Today, we're not just a booking platform – we're your travel companion, committed to 
                  making every journey memorable, from the moment you search to the moment you land.
                </p>
              </div>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Card variant="premium" className="p-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556388158-158dc78cd3ba?w=600&h=400&fit=crop" 
                  alt="Our Journey" 
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">15 Years of Excellence</h3>
                  <p className="text-slate-600">
                    From a small team to a global platform, our commitment to innovation never stops.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-slate-100 to-primary-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Our Values
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center group hover:scale-105 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-800">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Meet Our Team
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The passionate people behind SkyBooker's success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center group hover:scale-105 transition-all duration-300">
                <div className="relative mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 w-32 h-32 rounded-full mx-auto bg-gradient-to-r from-primary-500/20 to-secondary-500/20 group-hover:opacity-0 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-800">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {member.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
            Ready to Explore?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join millions of travelers who trust SkyBooker for their adventures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Start Booking
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;