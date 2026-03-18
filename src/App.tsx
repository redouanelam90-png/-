/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  BookOpen, 
  Video, 
  Smartphone, 
  MessageCircle, 
  Send, 
  ChevronRight, 
  Users, 
  Trophy, 
  ShieldCheck,
  Menu,
  X,
  School,
  GraduationCap,
  Image as ImageIcon
} from 'lucide-react';
import { askGemini } from './services/gemini';
import { Activity, SmartApp, Message } from './types';
import { activities, smartApps, galleryImages } from './data';
import Markdown from 'react-markdown';
import StoryMaker from './components/StoryMaker';

function StatCounter({ end, label, suffix = "+" }: { end: number, label: string, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-center p-8 bg-white rounded-[2rem] shadow-xl shadow-[#E67E22]/5 border border-gray-50 transform hover:-translate-y-2 transition-transform duration-300">
      <h3 className="text-5xl font-black text-[#E67E22] mb-3" dir="ltr">{count}{suffix}</h3>
      <p className="text-xl font-bold text-[#2D3436]">{label}</p>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [storyMakerOpen, setStoryMakerOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'مرحباً بك في مدرسة أحمد الفرقاني! كيف يمكنني مساعدتك اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const botResponse = await askGemini(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || 'عذراً، لم أستطع فهم ذلك.' }]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2D3436] font-sans selection:bg-[#E67E22] selection:text-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-[#E67E22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center text-white shadow-lg shadow-[#E67E22]/20">
                <School size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#2D3436]">مدرسة أحمد الفرقاني</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="hover:text-[#E67E22] transition-colors font-medium">الرئيسية</a>
              <a href="#activities" className="hover:text-[#E67E22] transition-colors font-medium">الأنشطة الموازية</a>
              <a href="#gallery" className="hover:text-[#E67E22] transition-colors font-medium">معرض الصور</a>
              <a href="#apps" className="hover:text-[#E67E22] transition-colors font-medium">التطبيقات الذكية</a>
              <button 
                onClick={() => setContactModalOpen(true)}
                className="bg-[#E67E22] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#D35400] transition-all shadow-md"
              >
                اتصل بنا
              </button>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center text-xl font-semibold">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>الرئيسية</a>
              <a href="#activities" onClick={() => setIsMenuOpen(false)}>الأنشطة الموازية</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)}>معرض الصور</a>
              <a href="#apps" onClick={() => setIsMenuOpen(false)}>التطبيقات الذكية</a>
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  setContactModalOpen(true);
                }}
                className="bg-[#E67E22] text-white py-4 rounded-xl"
              >
                اتصل بنا
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#E67E22]/10 text-[#E67E22] rounded-full text-sm font-bold mb-6">
              مستقبل أبنائكم يبدأ هنا
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-[#2D3436]">
              مدرسة أحمد الفرقاني <br />
              <span className="text-[#E67E22]">للتميز والإبداع</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg">
              نحن نؤمن بأن التعليم ليس مجرد تلقين، بل هو رحلة استكشافية تجمع بين المعرفة الأكاديمية والمهارات الحياتية والابتكار الرقمي.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#apps"
                className="bg-[#E67E22] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-[#E67E22]/20"
              >
                اكتشف برامجنا
              </a>
              <button 
                onClick={() => setContactModalOpen(true)}
                className="border-2 border-[#E67E22] text-[#E67E22] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#E67E22] hover:text-white transition-all"
              >
                جولة افتراضية
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80" 
                alt="School Environment"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#F1C40F] rounded-full -z-10 blur-2xl opacity-40"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#E67E22] rounded-full -z-10 blur-3xl opacity-30"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-[#E67E22]/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'تلميذ وتلميذة', value: '+500', icon: Users },
            { label: 'أستاذ كفء', value: '+40', icon: GraduationCap },
            { label: 'نشاط سنوي', value: '+100', icon: Trophy },
            { label: 'بيئة آمنة', value: '100%', icon: ShieldCheck },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl hover:bg-[#FDFCF8] transition-colors">
              <div className="w-12 h-12 bg-[#E67E22]/10 rounded-xl flex items-center justify-center text-[#E67E22] mx-auto mb-4">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-black text-[#2D3436] mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-[#FDFCF8] relative z-10 -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCounter end={500} label="تلميذ وتلميذة" />
            <StatCounter end={40} label="أستاذ وأستاذة" />
            <StatCounter end={20} label="سنة من التميز" />
            <StatCounter end={100} label="نسبة النجاح" suffix="%" />
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-24 px-4 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black text-[#2D3436] mb-4">الأنشطة الموازية</h2>
              <p className="text-gray-600 max-w-xl">نؤمن بأن الأنشطة الموازية هي قلب العملية التربوية، حيث ننمي مواهب التلاميذ ونعزز قيم التعاون والمواطنة.</p>
            </div>
            <button className="flex items-center gap-2 text-[#E67E22] font-bold group">
              مشاهدة جميع الفيديوهات <ChevronRight size={20} className="group-hover:translate-x-[-4px] transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {activities.map((activity) => (
              <motion.div 
                key={activity.id}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedActivity(activity)}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#E67E22]/5 group cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={activity.thumbnail} 
                    alt={activity.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                      <Video size={32} />
                    </div>
                  </div>
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[#E67E22]">
                    {activity.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{activity.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{activity.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-[#2D3436] mb-4">معرض الصور</h2>
            <p className="text-gray-600">لحظات مميزة من الحياة المدرسية اليومية والأنشطة الرياضية والتربوية.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image) => (
              <motion.div 
                key={image.id}
                whileHover={{ scale: 1.02 }}
                className="relative aspect-square rounded-3xl overflow-hidden group cursor-pointer shadow-md"
              >
                <img 
                  src={image.url} 
                  alt={image.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-bold text-sm md:text-base">{image.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Apps Section */}
      <section id="apps" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-[#2D3436] mb-4">التطبيقات الذكية</h2>
            <p className="text-gray-600">نواكب العصر الرقمي من خلال توفير حلول تقنية تسهل العملية التعليمية وتواصلنا مع الآباء.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {smartApps.map((app) => (
              <div key={app.id} className="p-8 rounded-[2.5rem] bg-[#FDFCF8] border-2 border-transparent hover:border-[#E67E22]/20 transition-all group">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#E67E22] mb-6 group-hover:scale-110 transition-transform">
                  {app.icon === 'School' && <School size={32} />}
                  {app.icon === 'BookOpen' && <BookOpen size={32} />}
                  {app.icon === 'MessageCircle' && <MessageCircle size={32} />}
                </div>
                <h3 className="text-2xl font-bold mb-4">{app.name}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">{app.description}</p>
                <button 
                  onClick={() => {
                    if (app.link === 'story-maker') setStoryMakerOpen(true);
                    else if (app.link === 'contact') setContactModalOpen(true);
                  }}
                  className="flex items-center gap-2 font-bold text-[#E67E22] group/btn"
                >
                  {app.link === 'story-maker' ? 'افتح صانع القصص' : 'تحميل التطبيق'} <Smartphone size={18} className="group-hover/btn:rotate-12 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2D3436] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center text-white">
                <School size={24} />
              </div>
              <span className="text-2xl font-bold">مدرسة أحمد الفرقاني</span>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed">
              مؤسسة تعليمية رائدة تهدف إلى تكوين جيل مبدع، مسؤول، ومواكب للتطورات العلمية والتكنولوجية.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">عن المدرسة</a></li>
              <li><a href="#" className="hover:text-white transition-colors">التسجيل</a></li>
              <li><a href="#" className="hover:text-white transition-colors">الأخبار</a></li>
              <li><a href="#" className="hover:text-white transition-colors">تواصل معنا</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-400">
              <li>شارع العلم، حي النجاح، الدار البيضاء</li>
              <li>الهاتف: 0522-000000</li>
              <li>البريد: contact@alfurqani.edu</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          جميع الحقوق محفوظة © {new Date().getFullYear()} مدرسة أحمد الفرقاني
        </div>
      </footer>

      {/* Chatbot */}
      <div className="fixed bottom-6 left-6 z-50">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-[350px] sm:w-[400px] h-[550px] rounded-[2rem] shadow-2xl border border-[#E67E22]/10 flex flex-col overflow-hidden mb-4"
            >
              <div className="bg-[#E67E22] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">المساعد الذكي</h3>
                    <p className="text-xs text-white/70">متصل الآن</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-1 rounded-lg">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FDFCF8]">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-[#E67E22] text-white rounded-tr-none' 
                        : 'bg-white text-[#2D3436] shadow-sm border border-[#E67E22]/5 rounded-tl-none'
                    }`}>
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-end">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#E67E22]/5 rounded-tl-none">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-[#E67E22] rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-[#E67E22] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-[#E67E22] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 bg-white border-t border-[#E67E22]/10">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="اكتب استفسارك هنا..."
                    className="flex-1 bg-[#FDFCF8] border border-[#E67E22]/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#E67E22]"
                  />
                  <button 
                    onClick={handleSend}
                    className="bg-[#E67E22] text-white p-2 rounded-xl hover:bg-[#D35400] transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="w-16 h-16 bg-[#E67E22] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        >
          {chatOpen ? <X size={28} /> : <MessageCircle size={28} />}
        </button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {storyMakerOpen && (
          <StoryMaker onClose={() => setStoryMakerOpen(false)} />
        )}
        {contactModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-md w-full text-center relative"
            >
              <button 
                onClick={() => setContactModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
              <div className="w-20 h-20 bg-[#E67E22]/10 rounded-3xl flex items-center justify-center text-[#E67E22] mx-auto mb-6">
                <MessageCircle size={40} />
              </div>
              <h3 className="text-2xl font-black mb-2">تواصل معنا</h3>
              <p className="text-gray-500 mb-8">نحن هنا للإجابة على جميع استفساراتكم.</p>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <p className="text-sm text-gray-400 mb-1">رقم الهاتف</p>
                  <p className="text-2xl font-black text-[#E67E22]" dir="ltr">0522-000000</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <p className="text-sm text-gray-400 mb-1">البريد الإلكتروني</p>
                  <p className="text-lg font-bold text-[#2D3436]">contact@alfurqani.edu</p>
                </div>
              </div>
              
              <button 
                onClick={() => setContactModalOpen(false)}
                className="w-full mt-8 bg-[#2D3436] text-white py-4 rounded-2xl font-bold"
              >
                إغلاق
              </button>
            </motion.div>
          </motion.div>
        )}
        {selectedActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedActivity(null)}
                className="absolute top-6 left-6 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
              >
                <X size={24} />
              </button>
              
              {selectedActivity.videoUrl.includes('youtube.com') || selectedActivity.videoUrl.includes('youtu.be') ? (
                <iframe
                  src={selectedActivity.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video 
                  src={selectedActivity.videoUrl} 
                  className="w-full h-full" 
                  controls 
                  autoPlay
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
