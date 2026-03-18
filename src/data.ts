import { Activity, SmartApp, GalleryImage } from './types';

// 💡 ملاحظة هامة لإضافة الفيديوهات والصور من حاسوبك:
// 1. قم برفع الملفات (فيديو أو صورة) إلى مجلد `public` الموجود في القائمة الجانبية على اليسار.
// 2. إذا رفعت فيديو باسم `my-video.mp4`، اكتب الرابط هكذا: '/my-video.mp4'
// 3. إذا رفعت صورة باسم `my-image.jpg`، اكتب الرابط هكذا: '/my-image.jpg'

export const activities: Activity[] = [
  {
    id: '1',
    title: 'دوري رمضان لكرة القدم 2024',
    description: 'شاهد ملخص المباراة النهائية المثيرة بين فريق الأمل وفريق النجوم في دوري رمضان السنوي.',
    // 👈 ضع مسار الفيديو المحلي هنا، مثلاً: '/football-match.mp4'
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    // 👈 ضع مسار الصورة المحلية هنا، مثلاً: '/football-thumb.jpg'
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    category: 'رياضة'
  },
  {
    id: '2',
    title: 'احتفالية اليوم الوطني للسلامة الطرقية',
    description: 'ورشات تطبيقية لتلاميذ المستوى الابتدائي حول قواعد المرور بالتعاون مع الأمن الوطني.',
    // 👈 مثال لفيديو محلي (بعد رفعه لمجلد public):
    videoUrl: '/safety-video.mp4', 
    thumbnail: 'https://images.unsplash.com/photo-1515162305114-8d320298e141?auto=format&fit=crop&w=800&q=80',
    category: 'توعية'
  },
  {
    id: '3',
    title: 'مهرجان الربيع للإبداع الفني',
    description: 'عرض لمواهب تلاميذ مدرسة أحمد الفرقاني في المسرح، الموسيقى، والرسم.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    category: 'ثقافة'
  }
];

export const smartApps: SmartApp[] = [
  {
    id: '1',
    name: 'تطبيق مدرستي',
    description: 'منصة لمتابعة الغياب، النقط، والواجبات المنزلية بشكل يومي.',
    icon: 'School',
    link: '#'
  },
  {
    id: '2',
    name: 'محفظتي الرقمية',
    description: 'صانع القصص السحري: حول خيال طفلك إلى قصة مصورة بأسلوب بيكسار.',
    icon: 'BookOpen',
    link: 'story-maker'
  },
  {
    id: '3',
    name: 'تواصل الآباء',
    description: 'تطبيق مخصص للتواصل المباشر بين الإدارة وأولياء الأمور.',
    icon: 'MessageCircle',
    link: 'contact'
  }
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
    caption: 'مختبر العلوم بأسلوب بيكسار'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    caption: 'مكتبة الأحلام السحرية'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    caption: 'أبطال الرياضة الصغار'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    caption: 'ساحة اللعب والمرح'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    caption: 'عالم الكتب الملون'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    caption: 'ورشة الفنانين الصغار'
  }
];
