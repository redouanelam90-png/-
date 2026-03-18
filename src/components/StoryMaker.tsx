import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Wand2, ChevronLeft, ChevronRight, X, Loader2 } from 'lucide-react';
import { generateStory, generateStoryImage } from '../services/gemini';
import { Story, StoryPage } from '../types';

interface StoryMakerProps {
  onClose: () => void;
}

export default function StoryMaker({ onClose }: StoryMakerProps) {
  const [step, setStep] = useState<'input' | 'generating' | 'reading'>('input');
  const [childName, setChildName] = useState('');
  const [topic, setTopic] = useState('');
  const [story, setStory] = useState<Story | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handleCreateStory = async () => {
    if (!childName || !topic) return;
    setStep('generating');
    setLoadingProgress(10);

    const storyData = await generateStory(topic, childName);
    if (!storyData || !storyData.pages) {
      alert('عذراً، فشل توليد القصة. حاول مرة أخرى.');
      setStep('input');
      return;
    }

    setLoadingProgress(30);
    const pagesWithImages: StoryPage[] = [];
    
    for (let i = 0; i < storyData.pages.length; i++) {
      const page = storyData.pages[i];
      const imageUrl = await generateStoryImage(page.imagePrompt);
      pagesWithImages.push({
        text: page.text,
        imageUrl: imageUrl || 'https://picsum.photos/seed/story/800/600'
      });
      setLoadingProgress(30 + ((i + 1) / storyData.pages.length) * 70);
    }

    setStory({ title: storyData.title, pages: pagesWithImages });
    setStep('reading');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/50 hover:text-white p-2"
      >
        <X size={32} />
      </button>

      <div className="max-w-4xl w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl relative">
        {step === 'input' && (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-[#E67E22]/10 rounded-3xl flex items-center justify-center text-[#E67E22] mx-auto mb-8">
              <Sparkles size={40} />
            </div>
            <h2 className="text-3xl font-black mb-4 text-[#2D3436]">صانع القصص السحري</h2>
            <p className="text-gray-500 mb-10">أدخل اسم طفلك وموضوع القصة لنصنع له مغامرة لا تُنسى بالذكاء الاصطناعي.</p>
            
            <div className="space-y-6 max-w-md mx-auto">
              <div>
                <label className="block text-right text-sm font-bold mb-2 mr-2">اسم البطل الصغير</label>
                <input 
                  type="text" 
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="مثلاً: أحمد"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#E67E22] rounded-2xl px-6 py-4 text-right outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-right text-sm font-bold mb-2 mr-2">موضوع المغامرة</label>
                <input 
                  type="text" 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="مثلاً: الفضاء، الغابة المسحورة، أعماق البحار"
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#E67E22] rounded-2xl px-6 py-4 text-right outline-none transition-all"
                />
              </div>
              <button 
                onClick={handleCreateStory}
                className="w-full bg-[#E67E22] text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#E67E22]/20"
              >
                <Wand2 size={24} /> ابدأ السحر
              </button>
            </div>
          </div>
        )}

        {step === 'generating' && (
          <div className="p-20 text-center">
            <div className="relative w-32 h-32 mx-auto mb-10">
              <Loader2 size={128} className="text-[#E67E22] animate-spin opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={48} className="text-[#E67E22] animate-pulse" />
              </div>
            </div>
            <h2 className="text-3xl font-black mb-4">جاري نسج خيوط القصة...</h2>
            <p className="text-gray-500 mb-8">نقوم الآن بكتابة الأحداث وتوليد الصور السحرية بأسلوب بيكسار.</p>
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden max-w-md mx-auto">
              <motion.div 
                className="h-full bg-[#E67E22]"
                initial={{ width: 0 }}
                animate={{ width: `${loadingProgress}%` }}
              />
            </div>
            <p className="mt-4 text-[#E67E22] font-bold">{Math.round(loadingProgress)}%</p>
          </div>
        )}

        {step === 'reading' && story && (
          <div className="flex flex-col md:flex-row h-[600px]">
            <div className="md:w-1/2 relative">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentPage}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  src={story.pages[currentPage].imageUrl} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-bold">
                {currentPage + 1} / {story.pages.length}
              </div>
            </div>
            <div className="md:w-1/2 p-12 flex flex-col justify-between bg-[#FDFCF8] text-right">
              <div>
                <h3 className="text-[#E67E22] font-bold mb-6 text-lg tracking-widest uppercase">
                  {story.title}
                </h3>
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={currentPage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-2xl font-medium leading-relaxed text-[#2D3436]"
                  >
                    {story.pages[currentPage].text}
                  </motion.p>
                </AnimatePresence>
              </div>
              
              <div className="flex justify-between items-center mt-12">
                <button 
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="p-4 rounded-2xl bg-white border border-gray-100 text-[#2D3436] disabled:opacity-30 hover:bg-gray-50 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
                <div className="flex gap-2">
                  {story.pages.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all ${i === currentPage ? 'w-8 bg-[#E67E22]' : 'w-2 bg-gray-200'}`}
                    />
                  ))}
                </div>
                <button 
                  disabled={currentPage === story.pages.length - 1}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="p-4 rounded-2xl bg-[#E67E22] text-white disabled:opacity-30 hover:bg-[#D35400] transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
