import { useEffect, useState } from 'react';
import {
  Shield,
  Phone,
  Mail,
  Clock,
  Bell,
  FileText,
  Camera,
  Users,
  UserCheck,
  DollarSign,
  Warehouse,
  Fuel,
  ShoppingBag,
  Building2,
  ShoppingCart,
  Factory,
  Store,
  Building,
  CheckCircle2,
  Play,
  Gift,
  Menu,
  X,
  Star,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Video,
  Zap,
  Award,
  TrendingUp,
  Eye,
} from 'lucide-react';

const WA_NUMBER = '923322224618';
const WA_MSG = encodeURIComponent(
  "Hi Dominion Tech, I'm interested in the 3-Day Free Trial for your Live CCTV Monitoring Services. Please contact me."
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

function openWA() {
  window.open(WA_URL, '_blank', 'noopener,noreferrer');
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Industries', id: 'industries' },
  { label: 'Benefits', id: 'benefits' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Contact', id: 'contact' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [showWATooltip, setShowWATooltip] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowWATooltip(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <div className="font-sans text-gray-900 overflow-x-hidden">

      {/* Urgency Banner */}
      <div className="bg-green-600 text-white text-center text-xs py-2 px-4 font-semibold tracking-wide">
        <span className="inline-flex items-center gap-2">
          <Zap size={16} className="animate-pulse" />
          LIMITED OFFER — Only <strong>7 Trial Slots</strong> Remaining This Month. Claim Yours Now!
          <Zap size={16} className="animate-pulse" />
        </span>
      </div>

      {/* Top Bar */}
      <div className="bg-[#111827] text-gray-300 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="mailto:dominiontechhq@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={15} />
              dominiontechhq@gmail.com
            </a>
            <button 
            // onClick={openWA} 
            className="flex items-center gap-1.5 hover:text-green-400 transition-colors">
              <Phone size={15} />
              +92 332 222 4618 &nbsp;|&nbsp; 24/7 Support
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            3-Day Free Trial Available
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2.5">
            <div className="w-25 h-15 flex items-center justify-center flex-shrink-0">
              <img
              src="/dominiontech1.png"
              alt="Dominion Tech Icon"
              width={70}
              height={70}
              className="rounded-lg"
            />
            </div>
            <div className="text-left">
              <div className="font-bold text-[#111827] text-base leading-tight">DOMINION TECH</div>
              <div className="text-[10px] text-gray-500 leading-tight">Keeping Your Business Protected 24/7</div>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="text-sm text-gray-700 hover:text-green-600 font-medium transition-colors">
                {link.label}
              </button>
            ))}
            <button 
            // onClick={openWA} 
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2 rounded transition-all hover:scale-105 flex items-center gap-1.5">
              <MessageCircle size={18} />
              START FREE TRIAL
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
            {NAV_LINKS.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="block w-full text-left py-2.5 text-sm text-gray-700 hover:text-green-600 font-medium border-b border-gray-50">
                {link.label}
              </button>
            ))}
            <button onClick={openWA} className="mt-3 w-full bg-green-600 text-white text-sm font-bold py-2.5 rounded flex items-center justify-center gap-2">
              <MessageCircle size={18} />
              START FREE TRIAL ON WHATSAPP
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative bg-[#0d1117] text-white min-h-[560px] flex items-center overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(13,17,23,0.97) 45%, rgba(13,17,23,0.50) 100%), url(https://images.pexels.com/photos/3205568/pexels-photo-3205568.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-16 w-full">
          <div className="max-w-xl">
            <p className="text-green-500 text-sm font-semibold tracking-widest uppercase mb-3">Professional</p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Live CCTV<br />Monitoring Services
            </h1>
            <p className="text-lg font-semibold text-gray-200 mb-3">
              Real-time surveillance. Instant alerts.<br />Stronger security. Better business.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Our monitoring specialists actively watch your cameras 24/7 to detect threats, prevent losses, and keep your business safe and compliant.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <button
                // onClick={openWA}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded text-sm transition-all hover:scale-105 flex items-center gap-2"
              >
                <MessageCircle size={20} />
                START 3-DAY FREE TRIAL
              </button>
              <button
                onClick={() => scrollTo('services')}
                className="flex items-center gap-2 border border-white text-white hover:bg-white hover:text-[#0d1117] font-bold px-6 py-3 rounded text-sm transition-colors"
              >
                <Play size={18} fill="currentColor" /> OUR SERVICES
              </button>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: <Clock size={24} className="text-green-500" />, label: '24/7 Live', sub: 'Monitoring' },
                { icon: <Bell size={24} className="text-green-500" />, label: 'Instant', sub: 'Incident Alerts' },
                { icon: <FileText size={24} className="text-green-500" />, label: 'Detailed', sub: 'Reporting' },
                { icon: <Camera size={24} className="text-green-500" />, label: 'Existing Camera', sub: 'Compatible' },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-2">
                  {f.icon}
                  <div>
                    <div className="text-xs font-semibold text-white leading-tight">{f.label}</div>
                    <div className="text-[11px] text-gray-400 leading-tight">{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="bg-[#111827] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <Eye size={27} className="text-green-500" />, value: '500+', label: 'Cameras Monitored' },
            { icon: <Award size={27} className="text-green-500" />, value: '200+', label: 'Businesses Protected' },
            { icon: <Zap size={27} className="text-green-500" />, value: '<90s', label: 'Avg. Response Time' },
            { icon: <TrendingUp size={27} className="text-green-500" />, value: '98%', label: 'Client Satisfaction' },
          ].map(stat => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              {stat.icon}
              <div className="text-2xl font-extrabold text-white">{stat.value}</div>
              <div className="text-gray-400 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA Strip */}
      <section className="bg-green-600 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Video size={24} className="text-white" />
            <span className="text-white font-semibold text-sm">
              Quick Video Call Available — Speak directly with our security specialist via WhatsApp.
            </span>
          </div>
          <button
            // onClick={openWA}
            className="bg-white text-green-700 hover:bg-gray-100 font-bold px-5 py-2 rounded text-sm transition-all hover:scale-105 flex items-center gap-2 flex-shrink-0"
          >
            <MessageCircle size={19} />
            Chat / Video Call Now
          </button>
        </div>
      </section>

      {/* Why Live Monitoring + Our Services */}
      <section id="services" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-10">
            <div className="md:col-span-2">
              <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-3">Why Live Monitoring Matters</p>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-4">
                See It. Detect It.{' '}
                <span className="text-green-600">Stop It.</span>
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Traditional CCTV systems record incidents after they occur. Live monitoring helps identify threats in real time, allowing immediate action and reducing potential losses.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                This clearly differentiates you from standard CCTV systems.
              </p>
              <div className="w-full h-1 bg-gray-500 rounded mb-4" />
            </div>

            <div className="md:col-span-3">
              <p className="text-green-600 text-xs font-bold tracking-widest uppercase mb-4">Our Services</p>
              <div className="grid gap-4">
                <div className="border border-gray-300 rounded-lg p-5 hover:shadow-md hover:border-green-300 transition-all">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Camera size={25} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">24/7 Live CCTV Monitoring</h3>
                      <p className="text-gray-500 text-xs mt-1">Our monitoring specialists actively observe your cameras in real time and identify:</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-1 ml-14">
                    {['Theft Attempts', 'Safety Violations', 'Suspicious Activities', 'Unauthorized Access', 'Trespassing Incidents', 'Employee Misconduct', 'Operational Irregularities'].map(item => (
                      <div key={item} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="border border-gray-300 rounded-lg p-5 hover:shadow-md hover:border-green-300 transition-all">
                    <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                      <FileText size={25} className="text-green-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm mb-2">Incident Reporting</h3>
                    <p className="text-gray-500 text-xs mb-3">Upon detecting unusual activity, our team immediately:</p>
                    {['Documents the incident', 'Provides detailed reports', 'Notifies designated personnel', 'Supports rapid response actions'].map(item => (
                      <div key={item} className="flex items-center gap-1.5 text-xs text-gray-600 mb-1">
                        <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="border border-gray-300 rounded-lg p-5 hover:shadow-md hover:border-green-300 transition-all">
                    <div className="w-11 h-11 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                      <Shield size={25} className="text-green-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm mb-2">Existing System Integration</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      No expensive equipment replacement. We work seamlessly with your current CCTV infrastructure, reducing setup costs and implementation time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section id="benefits" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase text-center mb-10">Key Benefits</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <Shield size={36} />, title: 'Loss Prevention', desc: 'Reduce theft, vandalism, and unauthorized activities through proactive monitoring.' },
              { icon: <Users size={36} />, title: 'Improved Employee Accountability', desc: 'Live monitoring encourages compliance with company policies and operational standards.' },
              { icon: <UserCheck size={36} />, title: 'Enhanced Customer Safety', desc: 'Maintain a safer environment for customers, visitors, and employees.' },
              { icon: <Bell size={36} />, title: 'Rapid Incident Response', desc: 'Receive immediate alerts, allowing management to respond quickly and effectively.' },
              { icon: <DollarSign size={36} />, title: 'Reduced Security Costs', desc: 'Avoid the expense of hiring additional on-site security personnel while maintaining continuous coverage.' },
            ].map(b => (
              <div key={b.title} className="flex flex-col items-center text-center group">
                <div className="text-gray-900 group-hover:text-green-600 transition-colors mb-4">{b.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-2">{b.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="bg-[#111827] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-500 text-xs font-bold tracking-widest uppercase text-center mb-3">Industries We Serve</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-10">
            We Proudly Provide Monitoring Services For
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6 mb-10">
            {[
              { icon: <Warehouse size={40} />, label: 'Warehouses' },
              { icon: <Fuel size={40} />, label: 'Gas Stations' },
              { icon: <ShoppingBag size={40} />, label: 'Retail Stores' },
              { icon: <Building2 size={40} />, label: 'Small Businesses' },
              { icon: <ShoppingCart size={40} />, label: 'Shopping Centers' },
              { icon: <Factory size={40} />, label: 'Industrial Facilities' },
              { icon: <Store size={40} />, label: 'Convenience Stores' },
              { icon: <Building size={40} />, label: 'Commercial Properties' },
            ].map(ind => (
              <div key={ind.label} className="flex flex-col items-center text-center gap-2 group cursor-default">
                <div className="text-green-500 group-hover:scale-110 transition-transform">{ind.icon}</div>
                <span className="text-white text-xs font-medium leading-tight">{ind.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase text-center mb-3">Simple Process</p>
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-10">Get Started in 3 Easy Steps</h2>
          <div className="grid md:grid-cols-3 gap-6 relative">
            {[
              { step: '1', title: 'Start Your Free Trial', desc: 'Message us on WhatsApp and we schedule a quick video call to assess your existing cameras at zero cost.', cta: true },
              { step: '2', title: 'Remote Setup (24–48 hrs)', desc: 'We securely connect to your camera system. No new hardware needed. Zero disruption to your operations.', cta: false },
              { step: '3', title: 'We Watch — You Relax', desc: 'Our team monitors your cameras around the clock. You receive instant alerts and daily activity reports.', cta: false },
            ].map((s, i) => (
              <div key={s.step} className="relative border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-green-300 transition-all text-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-4">{s.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                {s.cta && (
                  <button 
                  // onClick={openWA} 
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2 rounded transition-colors flex items-center gap-1.5 mx-auto">
                    <MessageCircle size={15} />
                    Start on WhatsApp
                  </button>
                )}
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/3 -right-3 text-green-500 font-bold text-lg z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase text-center mb-3">Client Testimonials</p>
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-10">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ahmed Raza',
                role: 'Retail Store Owner, Karachi',
                quote: 'Within the first week of live monitoring, Dominion Tech caught a shoplifting attempt we would have completely missed. Absolutely worth every rupee.',
                stars: 5,
                img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
              },
              {
                name: 'Fatima Sheikh',
                role: 'Warehouse Manager, Lahore',
                quote: 'The team was professional from day one. Setup was seamless — they worked with our existing cameras and had us live in less than 48 hours.',
                stars: 5,
                img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
              },
              {
                name: 'Usman Tariq',
                role: 'Gas Station Owner, Islamabad',
                quote: "The WhatsApp support is incredibly fast. I get alerts instantly and the monthly reports give me real insights into what's happening at my site.",
                stars: 5,
                img: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
              },
            ].map(t => (
              <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-green-200 transition-all">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose + Proposed Solution + Free Trial */}
      <section id="why-us" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-green-600 font-bold text-sm mb-4">WHY CHOOSE DOMINION TECH?</h3>
              <div className="space-y-2.5">
                {[
                  'Professional Monitoring Specialists',
                  'Real-Time Surveillance Coverage',
                  'Fast Incident Reporting',
                  'Affordable Monthly Plans',
                  'Existing Camera Compatibility',
                  'Customized Monitoring Solutions',
                  '24/7 Security Support',
                  '3-Day Free Trial Available',
                ].map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 size={19} className="text-green-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-green-600 font-bold text-sm mb-4">PROPOSED SOLUTION</h3>
              <div className="space-y-3">
                {[
                  'Initial CCTV System Assessment',
                  'Secure Remote Access Configuration',
                  'Real-Time Monitoring Services',
                  'Incident Alert Management',
                  'Daily/Weekly Activity Reports',
                  'Ongoing Technical Support',
                ].map((step, i) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <span className="text-sm text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-green-600 font-bold text-sm mb-4">FREE TRIAL OFFER</h3>
              <div className="border-2 border-green-500 rounded-xl p-5 bg-green-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Gift size={34} className="text-white" />
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    We offer a complimentary <strong>3-Day Free Trial</strong> so you can evaluate our monitoring services and experience the value before making a commitment.
                  </p>
                </div>
                <button
                  // onClick={openWA}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg text-sm transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={19} />
                  START FREE TRIAL ON WHATSAPP
                </button>
                <p className="text-center text-xs text-gray-500 mt-2">No credit card. No commitment. 100% free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-green-600 text-xs font-bold tracking-widest uppercase text-center mb-3">Common Questions</p>
          <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: 'Do I need to buy new cameras?', a: 'No. We integrate with your existing CCTV cameras. As long as you have internet-connected cameras, we can start monitoring without any new hardware investment.' },
              { q: 'How quickly can I get started?', a: 'Most clients are fully set up and live within 24–48 hours of contacting us. The trial starts from the day your system is connected.' },
              { q: 'What happens when a threat is detected?', a: 'Our team immediately notifies your designated contact via WhatsApp call/message, documents the incident with screenshots/timestamps, and provides a full report.' },
              { q: 'Is my camera footage secure?', a: 'Absolutely. We use encrypted, read-only remote access. We can only view your cameras — we cannot download or store your footage on our servers.' },
              { q: 'How much does it cost after the free trial?', a: 'We offer flexible, affordable monthly plans customized to your number of cameras and business size. Contact us on WhatsApp to get a personalized quote.' },
              { q: 'Can I reach you via WhatsApp for video calls?', a: 'Yes! Message or call us directly on WhatsApp. Our team is available 24/7 for support, consultations, and video demonstrations.' },
            ].map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-green-300 transition-colors">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                  {faqOpen === i
                    ? <ChevronUp size={20} className="text-green-600 flex-shrink-0" />
                    : <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                  }
                </button>
                {faqOpen === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section id="contact" className="bg-[#111827] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-500 text-xs font-bold tracking-widest uppercase mb-6">Contact Information</p>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-xl">Dominion Tech</h3>
                <a href="mailto:dominiontechhq@gmail.com" className="text-gray-400 text-sm hover:text-green-400 transition-colors flex items-center gap-1.5 mt-1">
                  <Mail size={16} />
                  dominiontechhq@gmail.com
                </a>
                <button 
                // onClick={openWA} 
                className="text-green-400 text-sm hover:text-green-300 transition-colors flex items-center gap-1.5 mt-1">
                  <MessageCircle size={16} />
                  +92 332 222 4618 (WhatsApp / Video Call)
                </button>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="text-white text-xl md:text-2xl font-semibold text-right">
                "Keeping Your Business Protected{' '}
                <span className="text-green-500 font-extrabold">24/7</span>"
              </div>
              <button
                // onClick={openWA}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg text-sm transition-all hover:scale-105 flex items-center gap-2"
              >
                <MessageCircle size={19} />
                Start Free Trial on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section
        className="relative bg-[#0d1117] py-14 overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(13,17,23,0.98) 55%, rgba(13,17,23,0.6) 100%), url(https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-500 text-xs font-bold tracking-widest uppercase mb-4">Closing Statement</p>
          <div className="max-w-lg">
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              We appreciate the opportunity to serve your organization. Dominion Tech is committed to providing dependable, proactive, and professional monitoring services that help protect your business, employees, customers, and assets.
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              We welcome the opportunity to demonstrate how Dominion Tech can strengthen your security operations while reducing risk and improving business visibility. Contact us today to schedule your complimentary 3-Day Free Trial.
            </p>
            <button
              // onClick={openWA}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg text-sm transition-all hover:scale-105 flex items-center gap-2"
            >
              <MessageCircle size={19} />
              Claim Your Free Trial Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0e15] py-5 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">© 2025 Dominion Tech. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy Policy</button>
            <span className="text-gray-700">|</span>
            <button className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms of Service</button>
            <span className="text-gray-700">|</span>
            <button onClick={() => scrollTo('contact')} className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Contact Us</button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {showWATooltip && (
          <div className="bg-white text-gray-800 text-xs font-semibold px-3 py-2 rounded-lg shadow-lg border border-gray-100 animate-bounce">
            Chat or Video Call Us!
          </div>
        )}
        <button
          // onClick={openWA}
          className="w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 relative"
          aria-label="Chat on WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-40" />
          <MessageCircle size={34} className="text-white relative z-10" fill="white" />
        </button>
      </div>
    </div>
  );
}
