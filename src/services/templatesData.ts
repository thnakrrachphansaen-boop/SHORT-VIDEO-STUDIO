import { AdTemplate } from '../types';

export const adTemplates: AdTemplate[] = [
  {
    id: 'tpl_product_launch',
    title: '🚀 เปิดตัวสินค้าพรีเมียม (Product Launch)',
    category: 'โฆษณาสินค้า',
    description: 'วิดีโอโปรโมชันระดับภาพยนตร์ เหมาะสำหรับสินค้าเทคโนโลยี แก็ดเจ็ต และอุปกรณ์ไฮเทค',
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    defaultPrompt: 'สมาร์ตโฟนรุ่นใหม่ล่าสุด ดีไซน์ไทเทเนียมขอบบางเฉียบ หรูหราทันสมัย',
    defaultStyle: 'Cinematic',
    scenesCount: 3,
    scenes: [
      {
        id: 's_pl_1',
        title: 'ฉากเปิดตัวทีเซอร์',
        narration: 'พบกับที่สุดแห่งนวัตกรรมและการออกแบบที่เหนือระดับ',
        visualPrompt: 'Close up shot of titanium smartphone edge in dark studio with cyan rim light, 4k',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_pl_2',
        title: 'นำเสนอจุดเด่น',
        narration: 'ขับเคลื่อนด้วยพลังชิป AI อัจฉริยะ และแบตเตอรี่ใช้งานได้ยาวนานตลอดวัน',
        visualPrompt: 'Smartphone floating in mid-air surrounded by glowing energy particles, dynamic motion',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_pl_3',
        title: 'ฉากเชิญชวน (Call to Action)',
        narration: 'สั่งจองล่วงหน้าได้แล้ววันนี้สัมผัสอนาคตก่อนใคร',
        visualPrompt: 'Sleek product packaging with brand logo and minimalist background, cinematic lighting',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'tpl_cafe_promo',
    title: '☕ รีวิวคาเฟ่และเบเกอรี่สุดอบอุ่น',
    category: 'ร้านอาหารและคาเฟ่',
    description: 'วิดีโอสั้นสำหรับ Instagram Reels และ TikTok โปรโมทร้านกาแฟ ขนมอบสดใหม่',
    thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    defaultPrompt: 'กาแฟดริปหอมกรุ่นและครัวซองต์อบร้อนท่ามกลางแสงแดดอ่อนยามเช้า',
    defaultStyle: 'Commercial',
    scenesCount: 2,
    scenes: [
      {
        id: 's_cp_1',
        title: 'ชงกาแฟยามเช้า',
        narration: 'เริ่มต้นเช้าวันใหม่ด้วยกาแฟดริปสูตรพิเศษที่ Cafe Nova',
        visualPrompt: 'Barista pouring steamed milk into latte art in warm cozy coffee shop, macro shot',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_cp_2',
        title: 'เบเกอรี่อบสดใหม่',
        narration: 'ทานคู่กับครัวซองต์เนยสดอบร้อนๆ หอมกรุ่นจากเตาทุกวัน',
        visualPrompt: 'Warm flaky croissants on wooden tray, cozy cafe background, shallow depth of field, 4k',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'tpl_fashion_sale',
    title: '🔥 แฟชั่นแฟลชเซล (Fashion Lookbook)',
    category: 'โปรโมชันร้านค้า',
    description: 'วิดีโอแฟชั่นสตรีทแวร์สุดชิค สำหรับโปรโมทคอลเลกชันใหม่และโปรโมชันลดราคา',
    thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80',
    defaultPrompt: 'นางแบบสตรีทแฟชั่นโพสท่าเท่ๆ หน้ากำแพงกราฟฟิตีเมืองใหญ่ยามค่ำคืน',
    defaultStyle: 'Social Media',
    scenesCount: 3,
    scenes: [
      {
        id: 's_fs_1',
        title: 'เปิดตัวลุคใหม่',
        narration: 'กำหนดสไตล์ของคุณด้วยคอลเลกชันฤดูใบไม้ร่วงใหม่ล่าสุด',
        visualPrompt: 'Fashion model in stylish oversized jacket walking towards camera with confident stride, city background',
        duration: 3,
        imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_fs_2',
        title: 'ดีเทลเนื้อผ้า',
        narration: 'เนื้อผ้าพรีเมียม ระบายอากาศดี ดีไซน์โดดเด่นไม่ซ้ำใคร',
        visualPrompt: 'Close up of premium fabric texture and stylish accessories, dramatic studio lighting',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_fs_3',
        title: 'ประกาศลดราคา',
        narration: 'ลดพิเศษ 50% เฉพาะสัปดาห์นี้เท่านั้น ช้อปเลย!',
        visualPrompt: 'Bold typography overlay on stylish fashion background, vibrant colors, dynamic motion',
        duration: 3,
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'tpl_fitness_workout',
    title: '⚡ ฟิตเนสและยิมปลุกพลัง (Fitness)',
    category: 'ธุรกิจและบริการ',
    description: 'วิดีโอออกกำลังกายสุดมันส์สำหรับยิม เทรนเนอร์ส่วนตัว และแอปฟิตเนส',
    thumbnail: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    defaultPrompt: 'นักกีฬาฝึกซ้อมครอส핏ในยิมหรูหรา แสงไฟดราม่า เหงื่อประกายสมจริง',
    defaultStyle: 'Cinematic',
    scenesCount: 3,
    scenes: [
      {
        id: 's_fw_1',
        title: 'ยกเวทสุดพลัง',
        narration: 'ก้าวข้ามขีดจำกัดของคุณ ทลายทุกความกลัว',
        visualPrompt: 'Athlete lifting heavy barbell with intense focus, chalk dust in gym air, dramatic spotlight',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_fw_2',
        title: 'คาร์ดิโอความเร็วสูง',
        narration: 'ความแข็งแกร่งสร้างได้ด้วยวินัยในทุกๆ วัน',
        visualPrompt: 'Sprinter sprinting on indoor track with motion blur and high speed camera angle',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 's_fw_3',
        title: 'สมัครสมาชิก',
        narration: 'เริ่มต้นเปลี่ยนแปลงตัวเองกับ ProFit Gym วันนี้',
        visualPrompt: 'Confident fitness trainer smiling in modern gym facility, professional lighting',
        duration: 4,
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80'
      }
    ]
  }
];
