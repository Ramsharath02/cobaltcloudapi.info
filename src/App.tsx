import React, { useState } from 'react';
import { 
  Cloud, 
  Code, 
  Zap, 
  BarChart3, 
  Users, 
  Mail, 
  ChevronRight,
  Shield,
  Cpu,
  Globe,
  Workflow,
  BookOpen,
  Star
} from 'lucide-react';

function App() {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                CobaltCloudAPI
              </span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['Home', 'Insights', 'API Tools', 'Cloud Trends', 'Automation Tips', 'Subscribe'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                CobaltCloudAPI
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
              Your weekly gateway to smarter APIs, cloud innovation, and next-gen automation strategies.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
                <Cloud className="w-4 h-4 mr-2" />
                Cloud Computing
              </span>
              <span className="inline-flex items-center px-4 py-2 bg-teal-100 text-teal-700 rounded-full font-medium">
                <Code className="w-4 h-4 mr-2" />
                API Development
              </span>
              <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
                <Zap className="w-4 h-4 mr-2" />
                Automation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Focus */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Newsletter Focus</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay ahead with curated insights on the technologies that power modern innovation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: "API Design & Security",
                description: "Best practices for scalable, secure API architecture"
              },
              {
                icon: <Cloud className="w-8 h-8" />,
                title: "Cloud Computing Updates",
                description: "Latest from AWS, Azure, GCP, and emerging platforms"
              },
              {
                icon: <Cpu className="w-8 h-8" />,
                title: "DevOps & CI/CD",
                description: "Containerization, deployment, and infrastructure insights"
              },
              {
                icon: <Workflow className="w-8 h-8" />,
                title: "Automation Frameworks",
                description: "Zapier, n8n, custom APIs, and workflow optimization"
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: "API-First Businesses",
                description: "Case studies and success stories from industry leaders"
              },
              {
                icon: <BookOpen className="w-8 h-8" />,
                title: "Tools & Tutorials",
                description: "Reviews, SDKs, integrations, and hands-on guides"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">About the Newsletter</h2>
            <p className="text-xl leading-relaxed mb-8 opacity-90">
              At CobaltCloudAPI, we believe APIs are the backbone of modern innovation. Our newsletter delivers a curated mix of insights, tools, and strategies to help developers, startups, and enterprises stay ahead in the fast-moving cloud and automation world.
            </p>
            <p className="text-lg leading-relaxed opacity-80">
              Whether you're building your first API or managing enterprise-scale systems, we bring clarity, depth, and actionable knowledge right to your inbox.
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What You'll Find Every Week</h2>
            <p className="text-xl text-gray-600">Consistent, valuable content delivered to your inbox</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Cloud className="w-6 h-6" />, title: "Cloud Updates", description: "Trends, case studies & platform news" },
              { icon: <Code className="w-6 h-6" />, title: "API Insights", description: "Best practices, security, and design hacks" },
              { icon: <Zap className="w-6 h-6" />, title: "Automation Tips", description: "Streamline workflows & save time" },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Tech Case Studies", description: "Real-world lessons from API-driven companies" },
              { icon: <Globe className="w-6 h-6" />, title: "Tool Reviews", description: "SDKs, integrations & developer stacks" },
              { icon: <BookOpen className="w-6 h-6" />, title: "Tutorials", description: "Hands-on guides for building faster, smarter systems" }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg text-blue-600 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Who Should Subscribe</h2>
            <p className="text-xl text-gray-600">Join a community of innovators and builders</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Code className="w-8 h-8" />, title: "Software Developers & Cloud Engineers", color: "blue" },
              { icon: <Users className="w-8 h-8" />, title: "API Product Managers & Architects", color: "teal" },
              { icon: <Star className="w-8 h-8" />, title: "SaaS Founders & Tech Startups", color: "purple" },
              { icon: <Cpu className="w-8 h-8" />, title: "DevOps & Automation Teams", color: "green" },
              { icon: <Globe className="w-8 h-8" />, title: "Tech Enthusiasts Exploring APIs & Cloud", color: "orange" }
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`flex items-center justify-center w-16 h-16 bg-${item.color}-100 rounded-xl text-${item.color}-600 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section id="subscribe" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Mail className="w-16 h-16 mx-auto mb-8 opacity-90" />
            <h2 className="text-4xl sm:text-5xl font-bold mb-8">Join the Cobalt Community</h2>
            <p className="text-xl mb-12 opacity-90 leading-relaxed">
              Be part of a growing network of developers, engineers, and innovators shaping the API-first future. 
              Subscribe today and get cutting-edge insights delivered straight to your inbox.
            </p>
            
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 text-lg"
                  required
                />
                <button
                  type="submit"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 flex items-center justify-center text-lg hover:scale-105 active:scale-95"
                >
                  Subscribe
                  <ChevronRight className={`w-5 h-5 ml-2 transition-transform duration-200 ${isHovered ? 'translate-x-1' : ''}`} />
                </button>
              </div>
            </form>
            
            <p className="text-sm mt-6 opacity-70">
              No spam, unsubscribe at any time. Join 10,000+ developers already subscribed.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              CobaltCloudAPI
            </span>
          </div>
          <div className="text-center">
            <p className="mb-4">
              Empowering developers with the latest in cloud, APIs, and automation.
            </p>
            <p className="text-sm text-gray-500">
              © 2025 CobaltCloudAPI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;