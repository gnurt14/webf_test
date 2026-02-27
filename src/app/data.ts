export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  image: string;
  description: string;
  totalLessons: number;
}

export interface Lesson {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  duration: number;
  xp: number;
  type: 'reading' | 'quiz' | 'practice';
  order: number;
  content: LessonContent;
  /** Content delivery format — defaults to 'text' if omitted */
  format?: LessonFormat;
  /** Single learning objective for this lesson */
  objective?: string;
}

export type LessonFormat = 'text' | 'flashcard' | 'video' | 'audio' | 'infographic';

export interface FlashCard {
  front: string;
  back: string;
  emoji?: string;
  hint?: string;
}

export interface VideoContent {
  thumbnailUrl: string;
  durationSec: number;
  transcript: string;
  keyPoints: string[];
}

export interface AudioContent {
  durationSec: number;
  transcript: string;
  keyPoints: string[];
  mood?: string;
}

export interface InfographicBlock {
  icon: string;
  heading: string;
  body: string;
  color: string;
}

export interface InfographicContent {
  title: string;
  subtitle?: string;
  blocks: InfographicBlock[];
  summary: string;
}

export interface LessonContent {
  sections: ContentSection[];
  quiz?: QuizQuestion[];
  flashcards?: FlashCard[];
  video?: VideoContent;
  audio?: AudioContent;
  infographic?: InfographicContent;
}

export interface ContentSection {
  type: 'text' | 'tip' | 'example' | 'highlight';
  title?: string;
  body: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: UserStats, completedLessons: string[]) => boolean;
  total: number;
  getProgress: (stats: UserStats, completedLessons: string[]) => number;
}

export interface UserStats {
  name: string;
  avatar: string;
  level: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  lessonsCompleted: number;
  totalMinutes: number;
  joinDate: string;
  streakDates: string[];
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  level: number;
}

export const categories: Category[] = [
  {
    id: 'productivity',
    name: 'Quản lý thời gian',
    icon: '🎯',
    color: '#FF6B35',
    gradient: 'from-orange-500 to-amber-400',
    image: 'https://images.unsplash.com/photo-1617294891800-30497d3cbee7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB3b3Jrc3BhY2UlMjBtaW5pbWFsfGVufDF8fHx8MTc3MTgyNjQwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Chinh phục thời gian, làm chủ cuộc sống',
    totalLessons: 7,
  },
  {
    id: 'communication',
    name: 'Giao tiếp hiệu quả',
    icon: '💬',
    color: '#4ECDC4',
    gradient: 'from-teal-500 to-cyan-400',
    image: 'https://images.unsplash.com/photo-1592829238140-d5b194da621f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBzcGVha2luZyUyMGNvbmZpZGVuY2V8ZW58MXx8fHwxNzcxODI5NzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Nói hay, viết giỏi, thuyết phục mọi người',
    totalLessons: 6,
  },
  {
    id: 'design',
    name: 'Tư duy sáng tạo',
    icon: '🎨',
    color: '#FF6B6B',
    gradient: 'from-pink-500 to-rose-400',
    image: 'https://images.unsplash.com/photo-1758600588449-ff2ca08fe149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHRoaW5raW5nJTIwY29sb3JmdWx8ZW58MXx8fHwxNzcxODI5NzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Mở khóa tiềm năng sáng tạo bên trong bạn',
    totalLessons: 6,
  },
  {
    id: 'coding',
    name: 'Lập trình cơ bản',
    icon: '💻',
    color: '#845EC2',
    gradient: 'from-sky-500 to-blue-400',
    image: 'https://images.unsplash.com/photo-1675495277087-10598bf7bcd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NzE4MTk5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Bước đầu vào thế giới lập trình',
    totalLessons: 7,
  },
  {
    id: 'mindfulness',
    name: 'Chánh niệm & Tập trung',
    icon: '🧘',
    color: '#2ECC71',
    gradient: 'from-emerald-500 to-green-400',
    image: 'https://images.unsplash.com/photo-1764192114257-ae9ecf97eb6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbWluZGZ1bG5lc3MlMjBjYWxtfGVufDF8fHx8MTc3MTc4MDkyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Tĩnh tâm để làm việc hiệu quả hơn',
    totalLessons: 6,
  },
  {
    id: 'english',
    name: 'Tiếng Anh giao tiếp',
    icon: '🌍',
    color: '#3498DB',
    gradient: 'from-blue-500 to-sky-400',
    image: 'https://images.unsplash.com/photo-1565022536102-f7645c84354a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwbGFuZ3VhZ2UlMjBsZWFybmluZyUyMGJvb2tzfGVufDF8fHx8MTc3MTc0MjcwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Tự tin giao tiếp tiếng Anh mỗi ngày',
    totalLessons: 6,
  },
];

export const allLessons: Lesson[] = [
  // ── PRODUCTIVITY ──
  {
    id: 'prod-1', categoryId: 'productivity', order: 1,
    title: 'Ma trận Eisenhower', description: 'Phân loại công việc theo mức độ quan trọng & khẩn cấp',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Ma trận 4 ô', body: 'Chia mọi công việc thành 4 nhóm: Quan trọng + Khẩn cấp → Làm ngay; Quan trọng + Không khẩn cấp → Lên lịch; Không quan trọng + Khẩn cấp → Ủy thác; Không quan trọng + Không khẩn cấp → Loại bỏ.' },
        { type: 'tip', title: 'Mẹo áp dụng', body: 'Mỗi sáng, viết 5 việc cần làm và phân loại vào 4 ô. Bạn sẽ ngạc nhiên khi thấy 80% thời gian dành cho ô "Không quan trọng".' },
        { type: 'highlight', title: 'Quy tắc vàng', body: '"Điều quan trọng hiếm khi khẩn cấp, điều khẩn cấp hiếm khi quan trọng." – Dwight D. Eisenhower' },
      ],
      quiz: [
        { id: 'pq1', question: 'Ô nào nên được ưu tiên đầu tư thời gian nhiều nhất?', options: ['Quan trọng + Khẩn cấp', 'Quan trọng + Không khẩn cấp', 'Không quan trọng + Khẩn cấp', 'Không quan trọng + Không khẩn cấp'], correctIndex: 1, explanation: 'Ô "Quan trọng + Không khẩn cấp" là nơi bạn lập kế hoạch, phát triển bản thân, và phòng ngừa vấn đề. Đầu tư ở đây giúp giảm số việc rơi vào ô khẩn cấp.' },
      ],
    },
  },
  {
    id: 'prod-2', categoryId: 'productivity', order: 2,
    title: 'Quy tắc 2 phút', description: 'Việc nhỏ dưới 2 phút? Làm ngay, đừng ghi lại',
    duration: 4, xp: 35, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Nguyên tắc đơn giản', body: 'Nếu một việc tốn ít hơn 2 phút để hoàn thành, hãy làm ngay lập tức thay vì ghi vào to-do list. Ví dụ: trả lời email ngắn, rửa cốc, sắp xếp giấy tờ.' },
        { type: 'example', title: 'Ví dụ', body: 'Thay vì ghi "trả lời email của sếp" vào danh sách, bạn mở ra trả lời luôn → tiết kiệm năng lượng não bộ cho việc ghi nhớ và quản lý task.' },
        { type: 'tip', title: 'Kết hợp thông minh', body: 'Dùng quy tắc 2 phút kết hợp với Ma trận Eisenhower: chỉ áp dụng cho việc ở ô "Khẩn cấp" hoặc "Quan trọng". Việc ở ô "Loại bỏ" thì bỏ qua luôn!' },
      ],
      quiz: [
        { id: 'pq2', question: 'Khi nào KHÔNG nên áp dụng quy tắc 2 phút?', options: ['Khi trả lời tin nhắn nhanh', 'Khi đang trong khung giờ deep work', 'Khi sắp xếp bàn làm việc', 'Khi rửa cốc'], correctIndex: 1, explanation: 'Trong khung giờ deep work, mọi sự gián đoạn đều phải tránh. Việc 2 phút có thể ghi lại và xử lý sau.' },
      ],
    },
  },
  {
    id: 'prod-3', categoryId: 'productivity', order: 3,
    title: 'Batch Processing', description: 'Nhóm các công việc tương tự lại xử lý cùng lúc',
    duration: 6, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Batch Processing là gì?', body: 'Thay vì check email 20 lần/ngày, hãy gom lại 3 khung giờ cố định. Não bộ hoạt động hiệu quả hơn khi xử lý các việc cùng loại liên tiếp, do không phải "chuyển ngữ cảnh".' },
        { type: 'highlight', title: 'Chi phí chuyển ngữ cảnh', body: 'Mỗi lần bạn chuyển từ việc này sang việc khác, não mất 15-25 phút để đạt lại trạng thái tập trung sâu. Batch processing giúp giảm thiểu "chi phí ẩn" này.' },
        { type: 'tip', title: 'Áp dụng ngay', body: '• Email: 9h, 13h, 17h\n• Họp: gom vào buổi chiều\n• Sáng tạo: khung sáng sớm\n• Admin: cuối ngày' },
      ],
      quiz: [
        { id: 'pq3', question: 'Batch processing giúp tiết kiệm thời gian chủ yếu nhờ?', options: ['Làm nhanh hơn', 'Giảm chi phí chuyển ngữ cảnh', 'Bỏ bớt công việc', 'Ủy thác cho người khác'], correctIndex: 1, explanation: 'Chi phí chuyển ngữ cảnh (context switching cost) là lý do chính. Khi não không phải liên tục thay đổi giữa các loại tác vụ, hiệu suất tăng đáng kể.' },
      ],
    },
  },
  {
    id: 'prod-4', categoryId: 'productivity', order: 4,
    title: 'Kỹ thuật Pomodoro nâng cao', description: 'Tùy chỉnh Pomodoro phù hợp với bạn',
    duration: 7, xp: 50, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Pomodoro không chỉ là 25 phút', body: 'Kỹ thuật Pomodoro truyền thống sử dụng chu kỳ 25 phút làm việc + 5 phút nghỉ. Tuy nhiên, nghiên cứu cho thấy thời gian tối ưu có thể khác nhau tùy người và loại công việc.' },
        { type: 'tip', title: 'Mẹo hay', body: 'Thử nghiệm với các khoảng thời gian: 25/5, 50/10, hoặc 90/20 phút. Ghi lại hiệu suất của bạn trong 1 tuần để tìm ra công thức phù hợp nhất.' },
        { type: 'highlight', title: 'Nguyên tắc vàng', body: 'Trong thời gian Pomodoro, hãy tắt hoàn toàn thông báo điện thoại. Mỗi lần bị gián đoạn, não bạn cần 23 phút để lấy lại sự tập trung!' },
        { type: 'example', title: 'Ví dụ thực tế', body: 'Anh Minh, lập trình viên, đã tăng năng suất 40% bằng cách dùng Pomodoro 50/10 cho coding và 25/5 cho email.' },
      ],
      quiz: [
        { id: 'pq4a', question: 'Sau khi bị gián đoạn, não cần bao lâu để lấy lại tập trung?', options: ['5 phút', '10 phút', '23 phút', '45 phút'], correctIndex: 2, explanation: 'Nghiên cứu của UC Irvine cho thấy não cần trung bình 23 phút 15 giây để quay lại trạng thái tập trung sâu.' },
        { id: 'pq4b', question: 'Điều nào KHÔNG phải là cách tùy chỉnh Pomodoro hiệu quả?', options: ['Thay đổi thời gian chu kỳ', 'Phân loại công việc', 'Luôn giữ 25/5 cố định', 'Ghi lại hiệu suất'], correctIndex: 2, explanation: 'Bạn nên thử nghiệm và điều chỉnh theo loại công việc và nhịp sinh học cá nhân.' },
      ],
    },
  },
  {
    id: 'prod-5', categoryId: 'productivity', order: 5,
    title: 'Eat That Frog', description: 'Làm việc khó nhất đầu tiên mỗi sáng',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Con ếch của bạn là gì?', body: '"Nếu việc đầu tiên bạn làm mỗi sáng là ăn một con ếch sống, bạn sẽ vui vẻ cả ngày vì biết điều tệ nhất đã qua." Eat That Frog nghĩa là: hãy làm việc khó nhất, quan trọng nhất đầu tiên.' },
        { type: 'highlight', body: 'Ý chí (willpower) là tài nguyên có hạn. Buổi sáng là lúc ý chí ở mức cao nhất. Hãy dành nó cho "con ếch" thay vì email hay mạng xã hội.' },
        { type: 'tip', title: '3 bước thực hiện', body: '1. Tối hôm trước: xác định "con ếch" cho ngày mai\n2. Sáng dậy: bắt tay vào ngay, không mở điện thoại\n3. Hoàn thành xong: thưởng cho bản thân 5 phút nghỉ' },
      ],
      quiz: [
        { id: 'pq5', question: 'Tại sao nên "ăn ếch" vào buổi sáng?', options: ['Vì buổi sáng yên tĩnh hơn', 'Vì ý chí ở mức cao nhất', 'Vì không ai nhắn tin', 'Vì não chưa hoạt động nhiều'], correctIndex: 1, explanation: 'Ý chí giống như pin điện thoại – đầy vào buổi sáng và cạn dần trong ngày. Hãy dùng lúc pin đầy cho việc khó nhất.' },
      ],
    },
  },
  {
    id: 'prod-6', categoryId: 'productivity', order: 6,
    title: 'Thiết kế ngày lý tưởng', description: 'Xây dựng daily routine tối ưu cho riêng bạn',
    duration: 8, xp: 60, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Tổng hợp & Áp dụng', body: 'Bài cuối cùng: kết hợp tất cả kỹ thuật đã học để thiết kế một ngày làm việc lý tưởng. Bạn sẽ tạo ra time-block schedule riêng phù hợp với nhịp sinh học và công việc của mình.' },
        { type: 'example', title: 'Mẫu ngày lý tưởng', body: '6:00 - Thức dậy, 5 phút mindfulness\n6:30 - Eat That Frog (việc quan trọng nhất)\n8:00 - Pomodoro 50/10 cho deep work\n12:00 - Nghỉ trưa + đi bộ\n13:30 - Batch email & họp\n16:00 - Pomodoro 25/5 cho task nhỏ\n17:30 - Review + Eisenhower cho ngày mai' },
        { type: 'highlight', title: 'Lưu ý quan trọng', body: 'Không có lịch "hoàn hảo" cho tất cả mọi người. Hãy thử nghiệm trong 2 tuần, ghi lại năng lượng và hiệu suất, rồi điều chỉnh dần.' },
        { type: 'tip', title: 'Thử thách 14 ngày', body: 'Cam kết theo lịch bạn thiết kế trong 14 ngày liên tiếp. Sau đó đánh giá và điều chỉnh. Đây là cách duy nhất để biết nó có hiệu quả hay không.' },
      ],
      quiz: [
        { id: 'pq6', question: 'Thứ tự tối ưu để sắp xếp công việc trong ngày là?', options: ['Email → Deep work → Họp', 'Deep work → Họp → Email', 'Họp → Email → Deep work', 'Eat That Frog → Deep work → Batch tasks'], correctIndex: 3, explanation: 'Eat That Frog (việc khó nhất) vào sáng sớm khi ý chí cao nhất, tiếp theo là deep work với Pomodoro, rồi batch tasks buổi chiều.' },
      ],
    },
  },

  // ── COMMUNICATION ──
  {
    id: 'comm-1', categoryId: 'communication', order: 1,
    title: 'Nghệ thuật lắng nghe chủ động', description: 'Lắng nghe để thấu hiểu, không chỉ để đáp lại',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Lắng nghe chủ động là gì?', body: 'Lắng nghe chủ động (Active Listening) là kỹ năng tập trung hoàn toàn vào người nói, hiểu thông điệp, và phản hồi có ý nghĩa. Đây là nền tảng của mọi mối quan hệ tốt đẹp.' },
        { type: 'tip', title: '3 bước thực hành', body: '1. Tập trung: Nhìn vào mắt, gật đầu, đặt điện thoại xuống\n2. Phản chiếu: "Ý bạn là..." để xác nhận hiểu đúng\n3. Đặt câu hỏi mở: "Bạn cảm thấy thế nào?"' },
        { type: 'highlight', body: '"Hầu hết mọi người không lắng nghe với ý định thấu hiểu. Họ lắng nghe với ý định đáp lại." — Stephen Covey' },
      ],
      quiz: [
        { id: 'cq1', question: 'Bước đầu tiên của lắng nghe chủ động?', options: ['Đặt câu hỏi ngay', 'Tập trung hoàn toàn', 'Chuẩn bị câu trả lời', 'Ghi chép lại'], correctIndex: 1, explanation: 'Tập trung là bước đầu tiên. Hãy dành 100% chú ý cho người nói trước khi làm bất cứ điều gì.' },
      ],
    },
  },
  {
    id: 'comm-2', categoryId: 'communication', order: 2,
    title: 'Ngôn ngữ cơ thể', description: 'Đọc và sử dụng body language hiệu quả',
    duration: 6, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: '93% là phi ngôn ngữ', body: 'Theo nghiên cứu của Albert Mehrabian, chỉ 7% giao tiếp qua lời nói, 38% qua giọng nói, 55% qua ngôn ngữ cơ thể. Điều này nghĩa là cách bạn nói quan trọng hơn nhiều so với nội dung bạn nói.' },
        { type: 'tip', title: '5 tín hiệu tích cực', body: '• Giao tiếp mắt 60-70% thời gian\n• Nghiêng người về phía trước nhẹ\n• Tay mở, không khoanh tay\n• Gật đầu nhẹ khi nghe\n• Mỉm cười tự nhiên' },
        { type: 'example', title: 'Tình huống phỏng vấn', body: 'Trong phỏng vấn xin việc, tư thế tự tin (vai thẳng, mắt nhìn thẳng, bắt tay chắc) có thể tăng 20-30% khả năng được nhận, bất kể câu trả lời có giống nhau.' },
      ],
      quiz: [
        { id: 'cq2', question: 'Theo Mehrabian, % giao tiếp qua lời nói là bao nhiêu?', options: ['7%', '38%', '55%', '25%'], correctIndex: 0, explanation: 'Chỉ 7% qua lời nói! 38% qua giọng điệu và 55% qua ngôn ngữ cơ thể. Hãy chú ý cách bạn thể hiện.' },
      ],
    },
  },
  {
    id: 'comm-3', categoryId: 'communication', order: 3,
    title: 'Storytelling thuyết phục', description: 'Kể chuyện để truyền cảm hứng và thuyết phục',
    duration: 7, xp: 50, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Tại sao kể chuyện hiệu quả?', body: 'Não người được lập trình để nhớ câu chuyện, không phải số liệu. Khi nghe một câu chuyện hay, não tiết ra oxytocin – hormone tạo cảm giác đồng cảm và tin tưởng.' },
        { type: 'highlight', title: 'Công thức STAR', body: 'S – Situation (Tình huống): Bối cảnh xảy ra\nT – Task (Nhiệm vụ): Thử thách phải đối mặt\nA – Action (Hành động): Bạn đã làm gì\nR – Result (Kết quả): Kết quả đạt được' },
        { type: 'tip', title: 'Mẹo kể chuyện', body: 'Luôn bắt đầu bằng xung đột hoặc câu hỏi. Ví dụ: "Khi tôi suýt bị sa thải..." hấp dẫn hơn rất nhiều so với "Năm ngoái, tôi đã cải thiện..."' },
      ],
      quiz: [
        { id: 'cq3a', question: 'Chữ T trong STAR là gì?', options: ['Timeline', 'Task', 'Technique', 'Target'], correctIndex: 1, explanation: 'T = Task (Nhiệm vụ/Thử thách). Đây là phần tạo kịch tính cho câu chuyện.' },
        { id: 'cq3b', question: 'Cách mở đầu nào hấp dẫn nhất?', options: ['Tôi muốn chia sẻ...', 'Hãy tưởng tượng bạn...', 'Theo số liệu...', 'Để tôi giới thiệu...'], correctIndex: 1, explanation: '"Hãy tưởng tượng..." kích hoạt trí tưởng tượng, tạo kết nối cảm xúc ngay từ đầu.' },
      ],
    },
  },
  {
    id: 'comm-4', categoryId: 'communication', order: 4,
    title: 'Xử lý xung đột', description: 'Biến mâu thuẫn thành cơ hội hợp tác',
    duration: 6, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Xung đột là bình thường', body: 'Xung đột không xấu – nó là tín hiệu cho thấy mọi người đang quan tâm. Vấn đề là cách bạn xử lý: phá hoại hay xây dựng?' },
        { type: 'highlight', title: 'Phương pháp I-Message', body: 'Thay vì: "Bạn luôn đi trễ!" (buộc tội)\nHãy nói: "Tôi cảm thấy lo lắng khi cuộc họp bắt đầu muộn, vì nó ảnh hưởng đến lịch trình của cả nhóm." (diễn tả cảm xúc + ảnh hưởng cụ thể)' },
        { type: 'tip', title: '5 bước giải quyết xung đột', body: '1. Bình tĩnh – hít thở 4-7-8\n2. Lắng nghe bên kia\n3. Dùng I-Message\n4. Tìm mục tiêu chung\n5. Đề xuất giải pháp win-win' },
      ],
      quiz: [
        { id: 'cq4', question: 'Phương pháp I-Message nhấn mạnh điều gì?', options: ['Lỗi của đối phương', 'Cảm xúc & ảnh hưởng cụ thể', 'Quy định công ty', 'Ý kiến của số đông'], correctIndex: 1, explanation: 'I-Message tập trung vào cảm xúc của BẠN và ảnh hưởng cụ thể, thay vì đổ lỗi. Điều này giảm phản ứng phòng thủ của đối phương.' },
      ],
    },
  },
  {
    id: 'comm-5', categoryId: 'communication', order: 5,
    title: 'Email chuyên nghiệp', description: 'Viết email ngắn gọn, hiệu quả, được phản hồi nhanh',
    duration: 5, xp: 40, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Công thức email hiệu quả', body: 'Một email tốt: Subject rõ ràng + 1 mục đích duy nhất + Call-to-action cụ thể. Tối đa 5 câu cho phần body.' },
        { type: 'example', title: 'So sánh', body: '❌ Subject: "Về việc hôm qua"\n✅ Subject: "Cần duyệt: Báo cáo Q3 trước 17h thứ 6"\n\n❌ Body: dài 3 đoạn\n✅ Body: "Hi anh/chị, gửi báo cáo Q3 kèm theo. Xin duyệt trước 17h thứ 6. Cảm ơn!"' },
        { type: 'tip', title: 'Quy tắc 5-sentence', body: 'Giới hạn email trong 5 câu: 1) Lời chào, 2) Bối cảnh, 3) Yêu cầu, 4) Deadline, 5) Cảm ơn. Người nhận sẽ phản hồi nhanh hơn 3x.' },
      ],
      quiz: [
        { id: 'cq5', question: 'Email hiệu quả cần bao nhiêu mục đích?', options: ['Càng nhiều càng tốt', 'Đúng 1', '2-3', 'Tùy trường hợp'], correctIndex: 1, explanation: 'Mỗi email nên có 1 mục đích duy nhất và 1 call-to-action rõ ràng. Nhiều mục đích → người nhận không biết ưu tiên gì.' },
      ],
    },
  },

  // ── DESIGN THINKING ──
  {
    id: 'design-1', categoryId: 'design', order: 1,
    title: 'Design Thinking là gì?', description: 'Tổng quan về tư duy thiết kế',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: '5 giai đoạn', body: 'Design Thinking gồm 5 giai đoạn: Empathize (Đồng cảm) → Define (Xác định) → Ideate (Ý tưởng) → Prototype (Nguyên mẫu) → Test (Kiểm thử). Quy trình này không tuyến tính mà lặp đi lặp lại.' },
        { type: 'highlight', body: 'Design Thinking không chỉ dành cho designer. Ai cũng có thể dùng nó để giải quyết vấn đề sáng tạo trong công việc và cuộc sống.' },
        { type: 'tip', title: 'Bắt đầu từ đâu?', body: 'Luôn bắt đầu từ Empathize. Hỏi: "Người dùng/khách hàng thực sự CẦN gì?" thay vì "Mình MUỐN làm gì?"' },
      ],
      quiz: [
        { id: 'dq1', question: 'Giai đoạn đầu tiên của Design Thinking?', options: ['Define', 'Ideate', 'Empathize', 'Prototype'], correctIndex: 2, explanation: 'Empathize (Đồng cảm) – hiểu sâu nhu cầu của người dùng là bước nền tảng.' },
      ],
    },
  },
  {
    id: 'design-2', categoryId: 'design', order: 2,
    title: 'Brainstorming đúng cách', description: 'Tạo ra nhiều ý tưởng hơn, tốt hơn',
    duration: 6, xp: 45, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: '4 quy tắc brainstorm', body: '1. Không phán xét\n2. Khuyến khích ý tưởng hoang dã\n3. Xây dựng trên ý tưởng người khác\n4. Số lượng trước, chất lượng sau' },
        { type: 'tip', title: 'Kỹ thuật SCAMPER', body: 'S-Substitute (Thay thế), C-Combine (Kết hợp), A-Adapt (Điều chỉnh), M-Modify (Sửa đổi), P-Put to other use (Dùng cách khác), E-Eliminate (Loại bỏ), R-Reverse (Đảo ngược)' },
        { type: 'example', title: 'Ví dụ SCAMPER', body: 'Cải tiến cái bút: Thay thế mực bằng LED (bút laser) → Kết hợp với USB (bút lưu trữ) → Đảo ngược: bút viết bằng ánh sáng trên không khí!' },
      ],
      quiz: [
        { id: 'dq2a', question: 'Điều nào vi phạm quy tắc brainstorm?', options: ['Nêu ý tưởng kỳ lạ', 'Phê bình ngay ý tưởng người khác', 'Nói nhiều ý tưởng nhanh', 'Xây dựng trên ý tưởng cũ'], correctIndex: 1, explanation: 'Phê bình ngay lập tức giết chết sáng tạo. Trong brainstorm, MỌI ý tưởng đều được chào đón.' },
        { id: 'dq2b', question: 'Chữ E trong SCAMPER là gì?', options: ['Enhance', 'Eliminate', 'Evaluate', 'Execute'], correctIndex: 1, explanation: 'E = Eliminate (Loại bỏ). Hỏi: "Nếu bỏ đi phần này thì sao?"' },
      ],
    },
  },
  {
    id: 'design-3', categoryId: 'design', order: 3,
    title: 'Mind Mapping', description: 'Tư duy phân nhánh để giải quyết vấn đề phức tạp',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Mind Map cơ bản', body: 'Mind Map là cách ghi chép bằng hình ảnh: chủ đề chính ở giữa, các nhánh tỏa ra xung quanh. Não bộ xử lý hình ảnh nhanh hơn 60.000 lần so với văn bản.' },
        { type: 'tip', title: 'Cách vẽ hiệu quả', body: '1. Từ khóa, không phải câu đầy đủ\n2. Dùng màu sắc khác nhau cho mỗi nhánh\n3. Thêm hình ảnh/biểu tượng\n4. Tối đa 7 nhánh chính\n5. Nhánh phụ = chi tiết hỗ trợ' },
        { type: 'highlight', body: 'Một nghiên cứu cho thấy sinh viên dùng mind map nhớ được 32% thông tin nhiều hơn so với ghi chép truyền thống.' },
      ],
      quiz: [
        { id: 'dq3', question: 'Não xử lý hình ảnh nhanh hơn văn bản bao nhiêu lần?', options: ['100 lần', '1000 lần', '60.000 lần', '10 lần'], correctIndex: 2, explanation: 'Nghiên cứu cho thấy não xử lý thông tin thị giác nhanh hơn 60.000 lần so với text. Đó là lý do mind map hiệu quả.' },
      ],
    },
  },
  {
    id: 'design-4', categoryId: 'design', order: 4,
    title: 'Tư duy ngược', description: 'Giải quyết vấn đề bằng cách suy nghĩ ngược lại',
    duration: 5, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Reverse Thinking', body: 'Thay vì hỏi "Làm sao để khách hàng hài lòng?", hãy hỏi "Làm sao để khách hàng ghét chúng ta?". Liệt kê tất cả cách làm sai → đảo ngược → bạn có danh sách việc cần làm đúng.' },
        { type: 'example', title: 'Ví dụ thực tế', body: 'Muốn giảm cân? Thay vì "Làm sao để giảm?", hỏi "Làm sao để tăng cân nhanh nhất?": ăn khuya, uống nước ngọt, không tập thể dục. Đảo ngược: không ăn khuya, uống nước lọc, tập đều đặn.' },
        { type: 'tip', title: 'Khi nào dùng?', body: 'Reverse Thinking đặc biệt hiệu quả khi: bạn bị bí ý tưởng, vấn đề quá phức tạp, hoặc cần nhìn vấn đề từ góc hoàn toàn mới.' },
      ],
      quiz: [
        { id: 'dq4', question: 'Bước đầu tiên của Reverse Thinking?', options: ['Tìm giải pháp', 'Hỏi ngược: làm sao để thất bại?', 'Phân tích dữ liệu', 'Hỏi ý kiến chuyên gia'], correctIndex: 1, explanation: 'Đúng! Hỏi ngược trước, liệt kê cách thất bại, rồi đảo ngược thành giải pháp.' },
      ],
    },
  },
  {
    id: 'design-5', categoryId: 'design', order: 5,
    title: 'Prototype nhanh', description: 'Biến ý tưởng thành hiện thực trong 30 phút',
    duration: 7, xp: 55, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Fail fast, learn faster', body: 'Prototype không cần hoàn hảo – chỉ cần đủ để kiểm tra ý tưởng. Một prototype bằng giấy 30 phút có thể tiết kiệm 3 tháng coding sai hướng.' },
        { type: 'tip', title: 'Các loại prototype', body: '• Paper prototype: vẽ tay trên giấy\n• Wireframe: dùng Figma/Canva\n• Role play: đóng vai tình huống\n• Storyboard: vẽ kịch bản\n• Landing page: tạo trang test ý tưởng' },
        { type: 'highlight', body: '"Nếu bạn không xấu hổ với phiên bản đầu tiên, nghĩa là bạn đã ra mắt quá muộn." – Reid Hoffman, co-founder LinkedIn' },
      ],
      quiz: [
        { id: 'dq5', question: 'Mục đích chính của prototype?', options: ['Tạo sản phẩm hoàn chỉnh', 'Kiểm tra ý tưởng nhanh', 'Trình bày đẹp cho sếp', 'Thu thập dữ liệu lớn'], correctIndex: 1, explanation: 'Prototype là để kiểm tra ý tưởng với chi phí thấp nhất. Fail fast → learn faster → succeed sooner.' },
      ],
    },
  },

  // ── CODING ──
  {
    id: 'code-1', categoryId: 'coding', order: 1,
    title: 'Tư duy lập trình', description: 'Computational Thinking – nền tảng của mọi lập trình viên',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: '4 trụ cột', body: 'Computational Thinking gồm: Decomposition (Phân rã vấn đề), Pattern Recognition (Nhận diện mẫu), Abstraction (Trừu tượng hóa), Algorithm (Thuật toán). Đây là cách suy nghĩ, không phải viết code.' },
        { type: 'example', title: 'Nấu mì tôm = Lập trình', body: 'Decomposition: đun nước, mở gói mì, cho gia vị. Pattern: mỗi lần nấu đều cùng bước. Abstraction: không cần biết nước sôi ở phân tử nào. Algorithm: thứ tự cụ thể từ bước 1 đến bước cuối.' },
        { type: 'highlight', body: 'Mọi người đều có thể học code – vì mọi người đều đang tư duy thuật toán mỗi ngày mà không biết!' },
      ],
      quiz: [
        { id: 'cdq1', question: 'Decomposition nghĩa là?', options: ['Phân hủy code', 'Phân rã vấn đề thành phần nhỏ', 'Xóa phần không cần', 'Tối ưu hiệu suất'], correctIndex: 1, explanation: 'Decomposition = chia bài toán lớn thành các bài toán nhỏ hơn, dễ giải quyết hơn.' },
      ],
    },
  },
  {
    id: 'code-2', categoryId: 'coding', order: 2,
    title: 'Biến và kiểu dữ liệu', description: 'Hiểu về "hộp đựng thông tin" trong lập trình',
    duration: 6, xp: 45, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Biến là gì?', body: 'Biến giống hộp có dán nhãn. Ví dụ: let tuoi = 25; → tạo hộp tên "tuoi", bỏ số 25 vào. Bạn có thể thay đổi: tuoi = 26; hoặc đọc ra: console.log(tuoi);' },
        { type: 'tip', title: 'Các kiểu dữ liệu cơ bản', body: '• Number (Số): 42, 3.14\n• String (Chuỗi): "Xin chào"\n• Boolean (Đúng/Sai): true, false\n• Array (Mảng): [1, 2, 3]\n• Object (Đối tượng): {ten: "An", tuoi: 25}' },
        { type: 'highlight', body: 'Đặt tên biến rõ ràng: "soLuongSanPham" tốt hơn "x". Code là viết cho NGƯỜI đọc, không chỉ cho máy.' },
      ],
      quiz: [
        { id: 'cdq2a', question: '"Hello World" thuộc kiểu dữ liệu nào?', options: ['Number', 'String', 'Boolean', 'Array'], correctIndex: 1, explanation: 'Text nằm trong dấu ngoặc kép ("") là String (chuỗi ký tự).' },
        { id: 'cdq2b', question: 'true/false thuộc kiểu nào?', options: ['Number', 'String', 'Boolean', 'Object'], correctIndex: 2, explanation: 'Boolean chỉ có 2 giá trị: true (đúng) và false (sai).' },
      ],
    },
  },
  {
    id: 'code-3', categoryId: 'coding', order: 3,
    title: 'Điều kiện If/Else', description: 'Dạy máy tính ra quyết định',
    duration: 6, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Ra quyết định', body: 'if (trời_mưa) { mang_ô(); } else { đi_bình_thường(); }\n\nĐây là cách máy tính quyết định: kiểm tra điều kiện → nếu đúng thì làm A, sai thì làm B.' },
        { type: 'example', title: 'Ví dụ thực tế', body: 'if (tuoi >= 18) {\n  console.log("Được bầu cử");\n} else if (tuoi >= 16) {\n  console.log("Được lái xe máy");\n} else {\n  console.log("Chưa đủ tuổi");\n}' },
        { type: 'tip', title: 'Toán tử so sánh', body: '== bằng, != không bằng, > lớn hơn, < nhỏ hơn, >= lớn hơn hoặc bằng, <= nhỏ hơn hoặc bằng' },
      ],
      quiz: [
        { id: 'cdq3', question: 'if (5 > 3) sẽ chạy khối nào?', options: ['else', 'if (vì 5 > 3 là true)', 'Không chạy gì', 'Báo lỗi'], correctIndex: 1, explanation: '5 > 3 là true → khối if được thực thi.' },
      ],
    },
  },
  {
    id: 'code-4', categoryId: 'coding', order: 4,
    title: 'Vòng lặp', description: 'Lặp lại hành động mà không cần viết đi viết lại',
    duration: 6, xp: 50, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Loop – Vòng lặp', body: 'Thay vì viết console.log("Xin chào") 100 lần, dùng:\nfor (let i = 0; i < 100; i++) {\n  console.log("Xin chào lần " + i);\n}\nChỉ 3 dòng thay vì 100!' },
        { type: 'tip', title: '2 loại vòng lặp phổ biến', body: 'for: khi biết số lần lặp. Ví dụ: in 10 dòng.\nwhile: khi KHÔNG biết số lần. Ví dụ: lặp cho đến khi người dùng nhập "quit".' },
        { type: 'highlight', title: 'Cảnh báo!', body: 'Vòng lặp vô hạn (infinite loop) xảy ra khi điều kiện luôn đúng. Ví dụ: while(true) {} sẽ treo máy. Luôn đảm bảo có cách thoát vòng lặp!' },
      ],
      quiz: [
        { id: 'cdq4a', question: 'for (let i = 0; i < 5; i++) lặp bao nhiêu lần?', options: ['4 lần', '5 lần', '6 lần', 'Vô hạn'], correctIndex: 1, explanation: 'i bắt đầu từ 0 và chạy khi i < 5: 0, 1, 2, 3, 4 → 5 lần.' },
        { id: 'cdq4b', question: 'Khi nào dùng while thay vì for?', options: ['Khi lặp ít', 'Khi không biết trước số lần lặp', 'Khi lặp nhiều', 'Khi muốn nhanh hơn'], correctIndex: 1, explanation: 'while phù hợp khi điều kiện dừng phụ thuộc vào input/sự kiện không biết trước.' },
      ],
    },
  },
  {
    id: 'code-5', categoryId: 'coding', order: 5,
    title: 'Hàm (Function)', description: 'Đóng gói logic để tái sử dụng',
    duration: 7, xp: 50, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Function = Công thức nấu ăn', body: 'Hàm là tập hợp các bước được đặt tên. Ví dụ:\nfunction tinhDienTich(dai, rong) {\n  return dai * rong;\n}\ntinhDienTich(5, 3); // → 15' },
        { type: 'tip', title: 'Tại sao cần hàm?', body: '• DRY: Don\'t Repeat Yourself – viết 1 lần, dùng nhiều lần\n• Dễ đọc: tinhDienTich(5,3) rõ hơn 5 * 3\n• Dễ sửa: sửa 1 chỗ, tất cả nơi dùng đều được cập nhật' },
        { type: 'highlight', body: 'Nguyên tắc: Một hàm chỉ làm MỘT việc. Nếu hàm tên "tinhVaInKetQua", hãy tách thành "tinhKetQua" và "inKetQua".' },
      ],
      quiz: [
        { id: 'cdq5', question: 'DRY trong lập trình nghĩa là?', options: ['Delete Repeated Yields', 'Don\'t Repeat Yourself', 'Data Reuse Yearly', 'Dynamic Recursive Yield'], correctIndex: 1, explanation: 'DRY = Don\'t Repeat Yourself. Viết code một lần, sử dụng lại nhiều lần thông qua function.' },
      ],
    },
  },
  {
    id: 'code-6', categoryId: 'coding', order: 6,
    title: 'Debug như Pro', description: 'Tìm và sửa lỗi một cách hệ thống',
    duration: 6, xp: 55, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Bug ở đâu?', body: 'Debug không phải may rủi. Có phương pháp: 1) Đọc thông báo lỗi (error message), 2) Thu hẹp phạm vi (binary search), 3) console.log các giá trị, 4) Rubber duck debugging.' },
        { type: 'tip', title: 'Rubber Duck Debugging', body: 'Giải thích code từng dòng cho... con vịt cao su (hoặc bất kỳ ai/vật gì). Quá trình giải thích sẽ giúp bạn tìm ra lỗi logic mà mắt thường bỏ qua!' },
        { type: 'highlight', body: 'Mẹo: 90% bug đến từ giả định sai. Khi bí, hãy tự hỏi: "Mình đang giả định điều gì là đúng mà có thể sai?"' },
      ],
      quiz: [
        { id: 'cdq6', question: 'Rubber Duck Debugging là gì?', options: ['Debug bằng tool đặc biệt', 'Giải thích code cho vật vô tri để tìm lỗi', 'Xóa tất cả viết lại', 'Hỏi Stack Overflow'], correctIndex: 1, explanation: 'Quá trình diễn giải code bằng lời nói đơn giản giúp não phát hiện lỗi logic mà scanning bằng mắt bỏ qua.' },
      ],
    },
  },

  // ── MINDFULNESS ──
  {
    id: 'mind-1', categoryId: 'mindfulness', order: 1,
    title: 'Chánh niệm là gì?', description: 'Hiểu về mindfulness và lợi ích khoa học',
    duration: 4, xp: 35, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Mindfulness = Hiện diện', body: 'Chánh niệm là khả năng chú tâm hoàn toàn vào khoảnh khắc hiện tại, không phán xét. Nghiên cứu tại Harvard: não người "lang thang" 47% thời gian → gây stress và giảm hiệu suất.' },
        { type: 'highlight', body: '8 tuần thiền chánh niệm (10 phút/ngày) có thể: giảm 28% cortisol (hormone stress), tăng khả năng tập trung 14%, cải thiện giấc ngủ 20%.' },
        { type: 'tip', title: 'Bắt đầu đơn giản', body: 'Ngay bây giờ: hít thở sâu 3 lần, cảm nhận không khí vào-ra. Đó là chánh niệm. Không cần ngồi thiền 1 tiếng!' },
      ],
      quiz: [
        { id: 'mq1', question: 'Não người "lang thang" bao nhiêu % thời gian?', options: ['10%', '25%', '47%', '75%'], correctIndex: 2, explanation: 'Nghiên cứu Harvard cho thấy 47% thời gian, tâm trí không tập trung vào việc đang làm. Chánh niệm giúp kéo con số này xuống.' },
      ],
    },
  },
  {
    id: 'mind-2', categoryId: 'mindfulness', order: 2,
    title: 'Bài tập thở 4-7-8', description: 'Kỹ thuật thở giúp giảm stress trong 60 giây',
    duration: 3, xp: 30, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Kỹ thuật thở 4-7-8', body: 'Được phát triển bởi Tiến sĩ Andrew Weil, kỹ thuật 4-7-8 giúp kích hoạt hệ thần kinh đối giao cảm, đưa cơ thể vào trạng thái thư giãn nhanh.' },
        { type: 'highlight', title: 'Cách thực hiện', body: 'Hít vào: 4 giây → Giữ: 7 giây → Thở ra: 8 giây.\nLặp lại 4 lần. Thực hiện 2 lần/ngày.' },
      ],
      quiz: [
        { id: 'mq2', question: 'Thứ tự đúng của kỹ thuật 4-7-8?', options: ['Hít 4s - Thở ra 7s - Giữ 8s', 'Hít 4s - Giữ 7s - Thở ra 8s', 'Giữ 4s - Hít 7s - Thở ra 8s', 'Thở ra 4s - Hít 7s - Giữ 8s'], correctIndex: 1, explanation: 'Hít vào 4 giây, giữ hơi 7 giây, và thở ra từ từ trong 8 giây.' },
      ],
    },
  },
  {
    id: 'mind-3', categoryId: 'mindfulness', order: 3,
    title: 'Body Scan', description: 'Quét cơ thể để giải phóng căng thẳng tích tụ',
    duration: 5, xp: 40, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: 'Body Scan Meditation', body: 'Body Scan là kỹ thuật quét chú ý từ đầu đến chân, nhận biết cảm giác ở từng phần cơ thể. Giúp phát hiện căng thẳng tích tụ mà bạn không nhận ra.' },
        { type: 'tip', title: 'Hướng dẫn 3 phút', body: '1. Ngồi/nằm thoải mái, nhắm mắt\n2. Chú ý đỉnh đầu → trán → mắt → hàm\n3. Xuống cổ → vai → cánh tay → bàn tay\n4. Ngực → bụng → hông\n5. Đùi → đầu gối → bắp chân → bàn chân\n6. Ở mỗi vùng, chỉ quan sát, không phán xét' },
        { type: 'highlight', body: 'Bạn có thể làm Body Scan ngay tại bàn làm việc. Chỉ cần 2-3 phút giữa các cuộc họp để "reset" cơ thể.' },
      ],
      quiz: [
        { id: 'mq3', question: 'Khi Body Scan gặp vùng đau, nên làm gì?', options: ['Cố gắng thư giãn vùng đó', 'Chỉ quan sát, không phán xét', 'Dừng ngay', 'Massage vùng đó'], correctIndex: 1, explanation: 'Chánh niệm = quan sát không phán xét. Chỉ nhận biết cảm giác, không cố thay đổi nó.' },
      ],
    },
  },
  {
    id: 'mind-4', categoryId: 'mindfulness', order: 4,
    title: 'Thiền đi bộ', description: 'Biến mỗi bước chân thành thiền định',
    duration: 4, xp: 35, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Walking Meditation', body: 'Không cần ngồi yên mới thiền được. Thiền đi bộ: đi chậm, cảm nhận bàn chân chạm đất, nhấc lên, đặt xuống. Tập trung vào cảm giác, không phải đích đến.' },
        { type: 'tip', title: 'Áp dụng hàng ngày', body: 'Lần tới đi từ phòng họp về bàn, hãy đi chậm hơn 30%, cảm nhận mỗi bước. Chỉ 1-2 phút nhưng giúp "reset" tinh thần hoàn toàn.' },
        { type: 'highlight', body: 'Thiền đi bộ đặc biệt phù hợp cho người thấy ngồi thiền khó, hay cho người sau khi ăn trưa cần tỉnh táo lại.' },
      ],
      quiz: [
        { id: 'mq4', question: 'Điều nào KHÔNG phải đặc điểm của thiền đi bộ?', options: ['Đi chậm, có ý thức', 'Tập trung vào bước chân', 'Đi nhanh để tập thể dục', 'Quan sát cảm giác cơ thể'], correctIndex: 2, explanation: 'Thiền đi bộ nhấn mạnh sự chậm rãi và ý thức, không phải tốc độ hay tập thể dục.' },
      ],
    },
  },
  {
    id: 'mind-5', categoryId: 'mindfulness', order: 5,
    title: 'Digital Detox', description: 'Giảm phụ thuộc công nghệ, tăng hiện diện',
    duration: 5, xp: 45, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Nghiện công nghệ', body: 'Người trung bình kiểm tra điện thoại 96 lần/ngày. Mỗi notification kích hoạt dopamine – tạo vòng lặp nghiện. Digital Detox giúp phá vỡ chu kỳ này.' },
        { type: 'tip', title: 'Detox từng bước', body: '• Level 1: Tắt notification không cần thiết\n• Level 2: Không điện thoại 1 tiếng trước ngủ\n• Level 3: Điện thoại không vào phòng ngủ\n• Level 4: 1 ngày/tuần không mạng xã hội\n• Level 5: Digital Sabbath – 24h offline' },
        { type: 'highlight', body: 'Sau 1 tuần Level 2, người dùng báo cáo: ngủ sâu hơn 25%, bớt lo âu 18%, và thức dậy tỉnh táo hơn.' },
      ],
      quiz: [
        { id: 'mq5', question: 'Người trung bình kiểm tra điện thoại bao nhiêu lần/ngày?', options: ['20 lần', '50 lần', '96 lần', '150 lần'], correctIndex: 2, explanation: 'Trung bình 96 lần/ngày! Tức là cứ mỗi 10 phút khi thức dậy bạn lại nhìn điện thoại 1 lần.' },
      ],
    },
  },

  // ── ENGLISH ──
  {
    id: 'eng-1', categoryId: 'english', order: 1,
    title: 'Small Talk như người bản xứ', description: 'Bắt chuyện tự nhiên trong mọi tình huống',
    duration: 5, xp: 40, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Small Talk 101', body: 'Small talk = giao tiếp nhẹ nhàng, không đi sâu vào chủ đề nặng. Chủ đề an toàn: thời tiết, sự kiện, du lịch, đồ ăn. Tránh: chính trị, tôn giáo, lương.' },
        { type: 'tip', title: 'Câu mở đầu hay', body: '• "How\'s your day going?" (Ngày hôm nay sao rồi?)\n• "Have you been to any good restaurants lately?"\n• "What do you do for fun?"\n• "Nice weather, isn\'t it?"' },
        { type: 'example', title: 'Hội thoại mẫu', body: 'A: "Hey! How\'s it going?"\nB: "Pretty good, thanks! Just got back from Da Nang."\nA: "Oh nice! How was it?"\nB: "Amazing! The beaches are gorgeous."' },
      ],
      quiz: [
        { id: 'eq1', question: 'Chủ đề nào TRÁNH trong small talk?', options: ['Thời tiết', 'Du lịch', 'Lương bổng', 'Đồ ăn'], correctIndex: 2, explanation: 'Lương, chính trị, tôn giáo là 3 chủ đề "cấm" trong small talk ở nhiều nền văn hóa.' },
      ],
    },
  },
  {
    id: 'eng-2', categoryId: 'english', order: 2,
    title: 'Email tiếng Anh', description: 'Viết email chuyên nghiệp bằng tiếng Anh',
    duration: 6, xp: 45, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Email Template', body: 'Cấu trúc: Greeting → Purpose → Details → Call to action → Closing.\nVí dụ: "Dear [Name], I\'m writing to [purpose]. [Details]. Could you please [CTA] by [deadline]? Best regards, [Name]"' },
        { type: 'tip', title: 'Cụm từ hữu ích', body: '• Xin lỗi: "I apologize for the delay"\n• Nhờ vả: "I would appreciate it if you could..."\n• Follow up: "I\'m just following up on..."\n• Đính kèm: "Please find attached..."' },
        { type: 'highlight', body: 'Pro tip: Dùng "Could you please..." thay vì "Can you..." để lịch sự hơn. Dùng "I would suggest..." thay vì "I think you should..."' },
      ],
      quiz: [
        { id: 'eq2a', question: '"Please find attached" có nghĩa?', options: ['Vui lòng tìm kiếm', 'Xin xem file đính kèm', 'Vui lòng liên hệ', 'Xin kiểm tra lại'], correctIndex: 1, explanation: '"Please find attached" = xin xem file đính kèm. Là cụm từ chuẩn trong email chuyên nghiệp.' },
        { id: 'eq2b', question: 'Cách nào lịch sự hơn?', options: ['Can you send it?', 'Send it to me.', 'Could you please send it?', 'I need you to send it.'], correctIndex: 2, explanation: '"Could you please..." là cách nhờ vả lịch sự và chuyên nghiệp nhất trong email business.' },
      ],
    },
  },
  {
    id: 'eng-3', categoryId: 'english', order: 3,
    title: 'Phrasal Verbs thường gặp', description: '20 phrasal verbs hay dùng nhất trong công việc',
    duration: 7, xp: 50, type: 'quiz',
    content: {
      sections: [
        { type: 'text', title: 'Phrasal Verbs = Động từ + Giới từ', body: 'Phrasal verbs tạo nghĩa hoàn toàn mới. "Look up" ≠ nhìn lên, mà = tra cứu. Người bản xứ dùng phrasal verbs rất nhiều trong giao tiếp hàng ngày.' },
        { type: 'tip', title: '10 phrasal verbs công sở', body: '1. Bring up = đề cập\n2. Come up with = nghĩ ra\n3. Figure out = tìm hiểu\n4. Follow up = theo dõi tiếp\n5. Get back to = phản hồi sau\n6. Look into = điều tra\n7. Put off = hoãn lại\n8. Set up = thiết lập\n9. Turn down = từ chối\n10. Work out = giải quyết' },
        { type: 'example', title: 'Dùng trong câu', body: '"Let me get back to you on that." (Để tôi phản hồi lại sau.)\n"Can we set up a meeting?" (Mình sắp xếp cuộc họp nhé?)\n"I\'ll look into it." (Tôi sẽ xem xét.)' },
      ],
      quiz: [
        { id: 'eq3a', question: '"Come up with" nghĩa là?', options: ['Đến cùng', 'Nghĩ ra, sáng tạo', 'Đi lên', 'Đồng ý'], correctIndex: 1, explanation: '"Come up with" = nghĩ ra, đề xuất. Ví dụ: "We need to come up with a new plan."' },
        { id: 'eq3b', question: '"Put off" nghĩa là?', options: ['Tắt đi', 'Cởi ra', 'Hoãn lại', 'Bỏ đi'], correctIndex: 2, explanation: '"Put off" = hoãn lại, trì hoãn. "Don\'t put off until tomorrow what you can do today."' },
      ],
    },
  },
  {
    id: 'eng-4', categoryId: 'english', order: 4,
    title: 'Presentation Skills', description: 'Thuyết trình tiếng Anh tự tin',
    duration: 6, xp: 50, type: 'reading',
    content: {
      sections: [
        { type: 'text', title: 'Structure your talk', body: 'Cấu trúc 3 phần: Opening (Hook + Agenda) → Body (3 điểm chính) → Closing (Summary + Call to action). Giới thiệu agenda ngay đầu để khán giả biết expect gì.' },
        { type: 'tip', title: 'Cụm từ thuyết trình', body: 'Opening: "Today, I\'d like to talk about..."\nTransition: "Moving on to the next point..."\nEmphasis: "The key takeaway here is..."\nClosing: "To sum up... Are there any questions?"' },
        { type: 'highlight', body: 'Quy tắc 10-20-30: 10 slides, 20 phút, font size 30pt. Đơn giản nhưng cực kỳ hiệu quả.' },
      ],
      quiz: [
        { id: 'eq4', question: 'Quy tắc 10-20-30 là gì?', options: ['10 người-20 phút-30 câu', '10 slides-20 phút-font 30pt', '10 ý-20 slides-30 phút', '10 phút-20 slides-30 câu'], correctIndex: 1, explanation: '10 slides, thuyết trình trong 20 phút, font tối thiểu 30pt. Giúp slide đơn giản và dễ theo dõi.' },
      ],
    },
  },
  {
    id: 'eng-5', categoryId: 'english', order: 5,
    title: 'Idioms for success', description: 'Thành ngữ tiếng Anh về thành công và nỗ lực',
    duration: 5, xp: 40, type: 'practice',
    content: {
      sections: [
        { type: 'text', title: '10 Idioms hay', body: '1. "Break the ice" = phá vỡ sự ngại ngùng\n2. "Think outside the box" = sáng tạo\n3. "Go the extra mile" = nỗ lực hơn\n4. "Hit the nail on the head" = nói trúng vấn đề\n5. "The ball is in your court" = đến lượt bạn quyết định' },
        { type: 'example', title: 'Dùng trong văn phòng', body: '"Sarah really went the extra mile on this project." (Sarah đã nỗ lực rất nhiều cho dự án.)\n"Let\'s think outside the box for this campaign." (Hãy sáng tạo hơn cho chiến dịch này.)' },
        { type: 'tip', title: 'Thêm 5 idioms', body: '6. "Piece of cake" = dễ ợt\n7. "Burn the midnight oil" = thức khuya làm việc\n8. "Get the ball rolling" = bắt đầu\n9. "Keep your chin up" = lạc quan lên\n10. "Once in a blue moon" = hiếm khi' },
      ],
      quiz: [
        { id: 'eq5', question: '"Go the extra mile" nghĩa là?', options: ['Đi xa hơn 1 dặm', 'Nỗ lực nhiều hơn mức cần thiết', 'Tập thể dục thêm', 'Đi công tác'], correctIndex: 1, explanation: '"Go the extra mile" = nỗ lực hơn kỳ vọng. Thể hiện sự chăm chỉ và cam kết.' },
      ],
    },
  },

  // ══════════════ NEW MULTI-FORMAT LESSONS ══════════════

  // ── PRODUCTIVITY: FLASHCARD ──
  {
    id: 'prod-7', categoryId: 'productivity', order: 7,
    title: 'Flashcard: Thuật ngữ Productivity',
    description: 'Nắm vững 8 thuật ngữ quan trọng nhất về năng suất',
    duration: 4, xp: 35, type: 'quiz',
    format: 'flashcard',
    objective: 'Ghi nhớ 8 thuật ngữ productivity cốt lõi và áp dụng ngay',
    content: {
      sections: [],
      flashcards: [
        { front: 'Deep Work', back: 'Làm việc tập trung cao độ, không bị gián đoạn.\nTạo ra giá trị lớn nhất trong thời gian ngắn nhất.', emoji: '🧠', hint: 'Cal Newport' },
        { front: 'Time Blocking', back: 'Chia ngày thành các khối thời gian cố định cho từng loại công việc.\nVí dụ: 8h-10h = Deep work, 10h-11h = Email.', emoji: '📅', hint: 'Lịch trình' },
        { front: 'Pareto 80/20', back: '80% kết quả đến từ 20% nỗ lực.\nTập trung vào 20% công việc tạo ra nhiều giá trị nhất.', emoji: '📊', hint: 'Vilfredo Pareto' },
        { front: 'Context Switching', back: 'Chi phí não bộ khi chuyển đổi giữa các tác vụ khác nhau.\nMỗi lần chuyển mất ~23 phút để lấy lại tập trung.', emoji: '🔄', hint: '23 phút' },
        { front: 'Flow State', back: 'Trạng thái "nhập định" — hoàn toàn chìm đắm trong công việc.\nNăng suất tăng gấp 5 lần khi ở Flow State.', emoji: '🌊', hint: 'Mihaly Csikszentmihalyi' },
        { front: 'Eat That Frog', back: 'Làm việc khó nhất, quan trọng nhất đầu tiên mỗi sáng.\nKhi ý chí ở mức cao nhất.', emoji: '🐸', hint: 'Brian Tracy' },
        { front: 'Eisenhower Matrix', back: 'Ma trận 2×2: Quan trọng/Không QT × Khẩn cấp/Không KC.\n4 hành động: Làm ngay, Lên lịch, Ủy thác, Loại bỏ.', emoji: '📋', hint: '4 ô' },
        { front: 'Pomodoro Technique', back: 'Làm việc 25 phút → Nghỉ 5 phút → Lặp lại.\nSau 4 chu kỳ: nghỉ dài 15-30 phút.', emoji: '🍅', hint: 'Cà chua' },
      ],
      quiz: [
        { id: 'pfc1', question: 'Flow State giúp tăng năng suất bao nhiêu lần?', options: ['2 lần', '3 lần', '5 lần', '10 lần'], correctIndex: 2, explanation: 'Nghiên cứu McKinsey cho thấy Flow State tăng năng suất gấp 5 lần so với trạng thái bình thường.' },
      ],
    },
  },

  // ── COMMUNICATION: VIDEO ──
  {
    id: 'comm-6', categoryId: 'communication', order: 6,
    title: 'Video: Cách từ chối khéo léo',
    description: 'Học nói "Không" mà vẫn giữ mối quan hệ tốt đẹp',
    duration: 3, xp: 40, type: 'reading',
    format: 'video',
    objective: 'Nắm được 3 công thức từ chối lịch sự trong công việc',
    content: {
      sections: [],
      video: {
        thumbnailUrl: 'https://images.unsplash.com/photo-1660794483744-d6c7ab2ac6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjBzcGVha2luZyUyMHByZXNlbnRhdGlvbiUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzE5MjEyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        durationSec: 90,
        transcript: 'Bạn có bao giờ nhận lời một việc mà trong lòng muốn từ chối? Hầu hết chúng ta sợ nói "Không" vì lo bị đánh giá. Nhưng nói "Có" với mọi thứ = nói "Không" với điều quan trọng nhất.\n\nCông thức 1: Sandwich — "Cảm ơn bạn đã nghĩ đến mình + Tiếc là mình không thể + Gợi ý thay thế"\n\nCông thức 2: Hoãn — "Để mình kiểm tra lịch rồi phản hồi sau nhé?" Cho mình thời gian suy nghĩ.\n\nCông thức 3: Ưu tiên — "Mình rất muốn giúp, nhưng đang tập trung vào dự án X. Sau thứ 6 mình rảnh hơn!"\n\nNhớ: Từ chối khéo léo KHÔNG phải ích kỷ — đó là tôn trọng thời gian của cả hai bên.',
        keyPoints: [
          'Nói "Có" với mọi thứ = Nói "Không" với điều quan trọng',
          'Công thức Sandwich: Cảm ơn + Từ chối + Gợi ý thay thế',
          'Công thức Hoãn: Xin thời gian suy nghĩ trước khi trả lời',
          'Công thức Ưu tiên: Giải thích bạn đang tập trung vào gì',
        ],
      },
      quiz: [
        { id: 'cv1', question: 'Công thức Sandwich gồm những bước nào?', options: ['Xin lỗi + Từ chối + Im lặng', 'Cảm ơn + Từ chối + Gợi ý thay thế', 'Đồng ý + Hoãn + Từ chối', 'Giải thích + Xin lỗi + Bỏ đi'], correctIndex: 1, explanation: 'Sandwich = bọc lời từ chối giữa 2 lớp tích cực: mở đầu bằng cảm ơn, kết thúc bằng gợi ý thay thế.' },
      ],
    },
  },

  // ── DESIGN: INFOGRAPHIC ──
  {
    id: 'design-6', categoryId: 'design', order: 6,
    title: 'Infographic: 5 Giai đoạn Design Thinking',
    description: 'Tổng hợp trực quan toàn bộ quy trình Design Thinking',
    duration: 4, xp: 40, type: 'reading',
    format: 'infographic',
    objective: 'Nắm được 5 giai đoạn và output cụ thể của mỗi giai đoạn',
    content: {
      sections: [],
      infographic: {
        title: 'Design Thinking Process',
        subtitle: '5 giai đoạn từ đồng cảm đến kiểm thử',
        blocks: [
          { icon: '❤️', heading: 'Empathize', body: 'Lắng nghe & quan sát người dùng.\nOutput: User Persona, Empathy Map', color: '#ec4899' },
          { icon: '🎯', heading: 'Define', body: 'Xác định vấn đề cốt lõi.\nOutput: Problem Statement (POV)', color: '#8b5cf6' },
          { icon: '💡', heading: 'Ideate', body: 'Brainstorm giải pháp sáng tạo.\nOutput: 50+ ý tưởng, Top 3 giải pháp', color: '#f59e0b' },
          { icon: '🔧', heading: 'Prototype', body: 'Tạo mô hình thử nghiệm nhanh.\nOutput: Paper/Digital Prototype', color: '#10b981' },
          { icon: '🧪', heading: 'Test', body: 'Kiểm thử với người dùng thật.\nOutput: Feedback, Insights mới', color: '#0ea5e9' },
        ],
        summary: 'Design Thinking là quy trình lặp (iterative) — không tuyến tính! Bạn có thể quay lại bất kỳ giai đoạn nào khi có insight mới.',
      },
      quiz: [
        { id: 'di1', question: 'Output của giai đoạn Empathize là gì?', options: ['Problem Statement', 'Prototype', 'User Persona & Empathy Map', '50+ ý tưởng'], correctIndex: 2, explanation: 'Empathize tạo ra User Persona (chân dung người dùng) và Empathy Map (bản đồ đồng cảm) — nền tảng cho mọi bước sau.' },
      ],
    },
  },

  // ── CODING: FLASHCARD ──
  {
    id: 'code-7', categoryId: 'coding', order: 7,
    title: 'Flashcard: Thuật ngữ Lập trình',
    description: 'Nắm vững 8 khái niệm lập trình cơ bản',
    duration: 4, xp: 35, type: 'quiz',
    format: 'flashcard',
    objective: 'Ghi nhớ 8 thuật ngữ lập trình quan trọng nhất cho người mới',
    content: {
      sections: [],
      flashcards: [
        { front: 'Variable (Biến)', back: 'Hộp chứa dữ liệu có tên.\nlet tuoi = 25;\n→ Tạo "hộp" tên tuoi, chứa số 25.', emoji: '📦', hint: 'Hộp có nhãn' },
        { front: 'Function (Hàm)', back: 'Tập hợp các bước được đặt tên, có thể tái sử dụng.\nGiống "công thức nấu ăn" trong lập trình.', emoji: '⚙️', hint: 'Công thức' },
        { front: 'Array (Mảng)', back: 'Danh sách có thứ tự chứa nhiều giá trị.\n["Táo", "Cam", "Chuối"]\nTruy cập: fruits[0] → "Táo"', emoji: '📋', hint: 'Danh sách' },
        { front: 'Loop (Vòng lặp)', back: 'Lặp lại hành động nhiều lần tự động.\nfor, while — thay vì viết 100 dòng giống nhau.', emoji: '🔁', hint: 'Lặp lại' },
        { front: 'Boolean', back: 'Kiểu dữ liệu chỉ có 2 giá trị: true hoặc false.\nDùng trong điều kiện if/else.', emoji: '✅', hint: 'Đúng/Sai' },
        { front: 'API', back: 'Application Programming Interface — "bồi bàn" giữa ứng dụng.\nApp gửi yêu cầu → API xử lý → Trả kết quả.', emoji: '🔌', hint: 'Người trung gian' },
        { front: 'Bug', back: 'Lỗi trong chương trình khiến nó chạy sai.\n"Bug" = con bọ — năm 1947, Grace Hopper tìm thấy con bướm kẹt trong máy tính!', emoji: '🐛', hint: 'Grace Hopper' },
        { front: 'Git', back: 'Hệ thống quản lý phiên bản code.\nGiống "Save game" — quay lại bất kỳ phiên bản nào.', emoji: '🌿', hint: 'Save game' },
      ],
      quiz: [
        { id: 'cfc1', question: 'API đóng vai trò gì?', options: ['Ngôn ngữ lập trình', 'Cơ sở dữ liệu', 'Trung gian giữa các ứng dụng', 'Trình duyệt web'], correctIndex: 2, explanation: 'API là "bồi bàn" — nhận yêu cầu từ ứng dụng, chuyển đến server xử lý, rồi trả kết quả về.' },
      ],
    },
  },

  // ── MINDFULNESS: AUDIO ──
  {
    id: 'mind-6', categoryId: 'mindfulness', order: 6,
    title: 'Audio: Thiền thở 5 phút',
    description: 'Bài thiền có hướng dẫn giúp giảm stress ngay lập tức',
    duration: 5, xp: 35, type: 'practice',
    format: 'audio',
    objective: 'Thực hành 1 bài thiền thở hoàn chỉnh và cảm nhận sự khác biệt',
    content: {
      sections: [],
      audio: {
        durationSec: 300,
        mood: 'calm',
        transcript: 'Hãy tìm một tư thế thoải mái. Nhắm mắt lại hoặc nhìn xuống nhẹ nhàng.\n\n[0:30] Hít vào thật sâu qua mũi... 1... 2... 3... 4. Cảm nhận bụng phồng lên.\n\n[1:00] Giữ hơi... 1... 2... 3... 4... 5... 6... 7.\n\n[1:15] Thở ra từ từ qua miệng... 1... 2... 3... 4... 5... 6... 7... 8. Cảm nhận cơ thể thư giãn.\n\n[2:00] Tiếp tục nhịp thở 4-7-8 này. Mỗi lần thở ra, hãy buông bỏ một lo lắng.\n\n[3:00] Bây giờ hãy quét cơ thể từ đỉnh đầu xuống. Trán... thả lỏng. Hàm... thả lỏng. Vai... hạ xuống.\n\n[4:00] Cảm nhận toàn bộ cơ thể nhẹ nhàng, thư thái. Bạn đang ở đây, trong khoảnh khắc này.\n\n[4:45] Từ từ mở mắt. Cảm nhận sự tĩnh lặng bên trong. Bạn đã sẵn sàng cho phần còn lại của ngày.',
        keyPoints: [
          'Nhịp thở 4-7-8: Hít 4s → Giữ 7s → Thở ra 8s',
          'Body scan: Quét và thả lỏng từng vùng cơ thể',
          'Mỗi lần thở ra = buông bỏ 1 lo lắng',
          'Chỉ 5 phút đủ để reset tinh thần hoàn toàn',
        ],
      },
      quiz: [
        { id: 'ma1', question: 'Thứ tự đúng của kỹ thuật thở trong bài thiền?', options: ['Thở ra 8s → Hít 4s → Giữ 7s', 'Hít 4s → Giữ 7s → Thở ra 8s', 'Giữ 7s → Hít 4s → Thở ra 8s', 'Hít 7s → Giữ 4s → Thở ra 8s'], correctIndex: 1, explanation: 'Hít vào 4 giây → Giữ 7 giây → Thở ra 8 giây. Thở ra dài hơn hít vào kích hoạt hệ thần kinh đối giao cảm.' },
      ],
    },
  },

  // ── ENGLISH: FLASHCARD ──
  {
    id: 'eng-6', categoryId: 'english', order: 6,
    title: 'Flashcard: Business English',
    description: 'Lật thẻ học 8 cụm từ tiếng Anh công sở thông dụng',
    duration: 4, xp: 35, type: 'quiz',
    format: 'flashcard',
    objective: 'Ghi nhớ 8 cụm từ Business English và biết cách dùng trong câu',
    content: {
      sections: [],
      flashcards: [
        { front: 'Touch base', back: 'Liên lạc ngắn, cập nhật tình hình.\n"Let\'s touch base tomorrow morning."', emoji: '🤝', hint: 'Cập nhật' },
        { front: 'On the same page', back: 'Cùng hiểu, cùng đồng ý về một vấn đề.\n"Are we all on the same page?"', emoji: '📄', hint: 'Đồng thuận' },
        { front: 'Circle back', back: 'Quay lại thảo luận vấn đề này sau.\n"Let me circle back on this after lunch."', emoji: '🔄', hint: 'Quay lại sau' },
        { front: 'Low-hanging fruit', back: 'Việc dễ làm, cho kết quả nhanh.\n"Let\'s start with the low-hanging fruit."', emoji: '🍎', hint: 'Dễ hái' },
        { front: 'Move the needle', back: 'Tạo ra tác động, thay đổi đáng kể.\n"Will this actually move the needle?"', emoji: '📈', hint: 'Tạo tác động' },
        { front: 'Bandwidth', back: 'Khả năng/thời gian rảnh để nhận thêm việc.\n"I don\'t have the bandwidth right now."', emoji: '📡', hint: 'Sức chứa' },
        { front: 'Leverage', back: 'Tận dụng, khai thác tối đa.\n"Let\'s leverage our existing network."', emoji: '⚡', hint: 'Tận dụng' },
        { front: 'Deliverables', back: 'Sản phẩm/kết quả cần bàn giao.\n"What are the key deliverables for Q3?"', emoji: '📦', hint: 'Bàn giao' },
      ],
      quiz: [
        { id: 'efc1', question: '"Low-hanging fruit" nghĩa là?', options: ['Trái cây rẻ', 'Việc dễ, cho kết quả nhanh', 'Mục tiêu thấp', 'Ăn vặt'], correctIndex: 1, explanation: '"Low-hanging fruit" = việc dễ thực hiện nhưng mang lại kết quả nhanh. Ưu tiên làm trước để tạo momentum.' },
      ],
    },
  },
];

export const achievements: Achievement[] = [
  {
    id: 'first-lesson', name: 'Bước đầu tiên', description: 'Hoàn thành bài học đầu tiên', icon: '🌱',
    condition: (_, cl) => cl.length >= 1, total: 1, getProgress: (_, cl) => Math.min(cl.length, 1),
  },
  {
    id: 'streak-7', name: 'Kiên trì 7 ngày', description: 'Duy trì streak 7 ngày liên tiếp', icon: '🔥',
    condition: (s) => s.currentStreak >= 7, total: 7, getProgress: (s) => Math.min(s.currentStreak, 7),
  },
  {
    id: 'streak-30', name: 'Thói quen vàng', description: 'Duy trì streak 30 ngày liên tiếp', icon: '💎',
    condition: (s) => s.longestStreak >= 30, total: 30, getProgress: (s) => Math.min(s.longestStreak, 30),
  },
  {
    id: 'xp-1000', name: 'Ngàn XP đầu tiên', description: 'Tích lũy 1,000 XP', icon: '⭐',
    condition: (s) => s.totalXp >= 1000, total: 1000, getProgress: (s) => Math.min(s.totalXp, 1000),
  },
  {
    id: 'xp-5000', name: 'Sao sáng', description: 'Tích lũy 5,000 XP', icon: '🌟',
    condition: (s) => s.totalXp >= 5000, total: 5000, getProgress: (s) => Math.min(s.totalXp, 5000),
  },
  {
    id: 'lessons-10', name: 'Người siêng năng', description: 'Hoàn thành 10 bài học', icon: '📚',
    condition: (_, cl) => cl.length >= 10, total: 10, getProgress: (_, cl) => Math.min(cl.length, 10),
  },
  {
    id: 'multi-skill', name: 'Đa năng', description: 'Học ít nhất 3 kỹ năng khác nhau', icon: '🎯',
    condition: (_, cl) => {
      const cats = new Set(allLessons.filter(l => cl.includes(l.id)).map(l => l.categoryId));
      return cats.size >= 3;
    },
    total: 3,
    getProgress: (_, cl) => {
      const cats = new Set(allLessons.filter(l => cl.includes(l.id)).map(l => l.categoryId));
      return Math.min(cats.size, 3);
    },
  },
  {
    id: 'quiz-master', name: 'Quiz Master', description: 'Hoàn thành 5 bài quiz', icon: '🧠',
    condition: (_, cl) => {
      return allLessons.filter(l => cl.includes(l.id) && l.type === 'quiz').length >= 5;
    },
    total: 5,
    getProgress: (_, cl) => {
      return Math.min(allLessons.filter(l => cl.includes(l.id) && l.type === 'quiz').length, 5);
    },
  },
];

export const initialUserStats: UserStats = {
  name: 'Minh Anh',
  avatar: '🧑‍💻',
  level: 1,
  totalXp: 0,
  currentStreak: 0,
  longestStreak: 0,
  lessonsCompleted: 0,
  totalMinutes: 0,
  joinDate: '2026-02-10',
  streakDates: [],
};

export const leaderboard: LeaderboardUser[] = [
  { id: '1', name: 'Thanh Hà', avatar: '👩‍🎓', xp: 4820, streak: 32, level: 18 },
  { id: '2', name: 'Đức Anh', avatar: '🧑‍💼', xp: 4150, streak: 28, level: 16 },
  { id: '3', name: 'Mai Linh', avatar: '👩‍💻', xp: 3680, streak: 21, level: 14 },
  { id: '4', name: 'Hoàng Nam', avatar: '🧑‍🔬', xp: 3200, streak: 19, level: 13 },
  { id: '5', name: 'Thu Trang', avatar: '👩‍🎨', xp: 2900, streak: 15, level: 12 },
  { id: '6', name: 'Quốc Bảo', avatar: '🧑‍🚀', xp: 2650, streak: 14, level: 11 },
  { id: '7', name: 'Ngọc Ánh', avatar: '👩‍🏫', xp: 2100, streak: 10, level: 9 },
  { id: '8', name: 'Minh Khôi', avatar: '🧑‍🎤', xp: 1750, streak: 8, level: 8 },
  { id: '9', name: 'Phương Nhi', avatar: '👩‍⚕️', xp: 1400, streak: 7, level: 7 },
  { id: '10', name: 'Văn Hùng', avatar: '🧑‍🏭', xp: 980, streak: 5, level: 5 },
];

export const motivationalQuotes = [
  { text: 'Mỗi ngày 5 phút, một năm sau bạn sẽ là người khác.', author: 'Micro-learning' },
  { text: 'Hành trình vạn dặm bắt đầu từ một bước chân.', author: 'Lão Tử' },
  { text: 'Đừng so sánh bản thân hôm nay với người khác. Hãy so với bản thân ngày hôm qua.', author: 'Jordan Peterson' },
  { text: 'Kiến thức là sức mạnh, nhưng thực hành mới tạo ra kết quả.', author: 'Tony Robbins' },
  { text: 'Bí mật thành công là bắt đầu.', author: 'Mark Twain' },
  { text: 'Điều duy nhất bạn phải sợ là sự sợ hãi.', author: 'Franklin Roosevelt' },
  { text: 'Thất bại là gia vị giúp thành công thêm ngọt ngào.', author: 'Truman Capote' },
];

export const XP_PER_LEVEL = 300;

export function calculateLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function xpToNextLevel(xp: number): number {
  return XP_PER_LEVEL - (xp % XP_PER_LEVEL);
}

export function xpProgressPercent(xp: number): number {
  return ((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
}

// ══════════════ STUDY GROUPS ══════════════

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'admin' | 'member';
  xpThisWeek: number;
  lessonsThisWeek: number;
  currentStreak: number;
  activeToday: boolean;
  joinedAt: string;
}

export interface GroupChallenge {
  title: string;
  description: string;
  targetLessons: number;
  currentLessons: number;
  deadline: string;
  rewardXp: number;
}

export interface GroupActivity {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatar: string;
  type: 'lesson' | 'achievement' | 'streak' | 'joined' | 'challenge';
  description: string;
  timestamp: number;
}

export interface StudyGroup {
  id: string;
  name: string;
  emoji: string;
  description: string;
  gradient: string;
  isPublic: boolean;
  inviteCode: string;
  weeklyGoal: number;
  createdAt: string;
  members: GroupMember[];
  challenge: GroupChallenge;
  activities: GroupActivity[];
}

export interface GroupInvite {
  id: string;
  groupId: string;
  groupName: string;
  groupEmoji: string;
  inviterName: string;
  inviterAvatar: string;
  memberCount: number;
}

export const initialGroups: StudyGroup[] = [
  {
    id: 'grp-1', name: 'Code Warriors', emoji: '⚔️',
    description: 'Chinh phục thế giới lập trình cùng nhau!',
    gradient: 'from-[#0066b3] to-[#0080d4]', isPublic: false, inviteCode: 'CODE-W2026', weeklyGoal: 15, createdAt: '2026-02-01',
    members: [
      { id: 'me', name: 'Minh Anh', avatar: '🧑‍💻', role: 'admin', xpThisWeek: 0, lessonsThisWeek: 0, currentStreak: 0, activeToday: true, joinedAt: '2026-02-01' },
      { id: 'm1', name: 'Đức Anh', avatar: '🧑‍💼', role: 'member', xpThisWeek: 280, lessonsThisWeek: 6, currentStreak: 14, activeToday: true, joinedAt: '2026-02-02' },
      { id: 'm2', name: 'Mai Linh', avatar: '👩‍💻', role: 'member', xpThisWeek: 210, lessonsThisWeek: 5, currentStreak: 9, activeToday: false, joinedAt: '2026-02-03' },
      { id: 'm3', name: 'Hoàng Nam', avatar: '🧑‍🔬', role: 'member', xpThisWeek: 165, lessonsThisWeek: 4, currentStreak: 7, activeToday: true, joinedAt: '2026-02-05' },
      { id: 'm4', name: 'Thu Trang', avatar: '👩‍🎨', role: 'member', xpThisWeek: 120, lessonsThisWeek: 3, currentStreak: 5, activeToday: false, joinedAt: '2026-02-07' },
    ],
    challenge: { title: 'Sprint tuần này!', description: 'Cả nhóm cùng hoàn thành 15 bài học', targetLessons: 15, currentLessons: 18, deadline: '2026-02-28', rewardXp: 100 },
    activities: [
      { id: 'a1', memberId: 'm1', memberName: 'Đức Anh', memberAvatar: '🧑‍💼', type: 'lesson', description: 'hoàn thành "Vòng lặp"', timestamp: 12 },
      { id: 'a2', memberId: 'm3', memberName: 'Hoàng Nam', memberAvatar: '🧑‍🔬', type: 'streak', description: 'đạt streak 7 ngày!', timestamp: 45 },
      { id: 'a3', memberId: 'm2', memberName: 'Mai Linh', memberAvatar: '👩‍💻', type: 'lesson', description: 'hoàn thành "Debug như Pro"', timestamp: 120 },
      { id: 'a4', memberId: 'm1', memberName: 'Đức Anh', memberAvatar: '🧑‍💼', type: 'achievement', description: 'mở khóa "Quiz Master"', timestamp: 180 },
      { id: 'a5', memberId: 'm4', memberName: 'Thu Trang', memberAvatar: '👩‍🎨', type: 'lesson', description: 'hoàn thành "Biến và kiểu dữ liệu"', timestamp: 300 },
    ],
  },
  {
    id: 'grp-2', name: 'Morning Hustlers', emoji: '🌅',
    description: 'Học sáng sớm, thành công sớm!',
    gradient: 'from-orange-500 to-rose-500', isPublic: false, inviteCode: 'MORN-H2026', weeklyGoal: 10, createdAt: '2026-01-15',
    members: [
      { id: 'm5', name: 'Thanh Hà', avatar: '👩‍🎓', role: 'admin', xpThisWeek: 340, lessonsThisWeek: 7, currentStreak: 21, activeToday: true, joinedAt: '2026-01-15' },
      { id: 'me', name: 'Minh Anh', avatar: '🧑‍💻', role: 'member', xpThisWeek: 0, lessonsThisWeek: 0, currentStreak: 0, activeToday: true, joinedAt: '2026-02-10' },
      { id: 'm6', name: 'Quốc Bảo', avatar: '🧑‍🚀', role: 'member', xpThisWeek: 195, lessonsThisWeek: 4, currentStreak: 11, activeToday: true, joinedAt: '2026-01-20' },
      { id: 'm7', name: 'Ngọc Ánh', avatar: '👩‍🏫', role: 'member', xpThisWeek: 140, lessonsThisWeek: 3, currentStreak: 6, activeToday: false, joinedAt: '2026-02-01' },
    ],
    challenge: { title: 'Dậy sớm, học giỏi!', description: 'Mỗi thành viên ít nhất 3 bài trong tuần', targetLessons: 12, currentLessons: 14, deadline: '2026-02-28', rewardXp: 80 },
    activities: [
      { id: 'b1', memberId: 'm5', memberName: 'Thanh Hà', memberAvatar: '👩‍🎓', type: 'lesson', description: 'hoàn thành "Eat That Frog"', timestamp: 30 },
      { id: 'b2', memberId: 'm6', memberName: 'Quốc Bảo', memberAvatar: '🧑‍🚀', type: 'streak', description: 'đạt streak 11 ngày!', timestamp: 90 },
      { id: 'b3', memberId: 'm5', memberName: 'Thanh Hà', memberAvatar: '👩‍🎓', type: 'achievement', description: 'mở khóa "Thói quen vàng"', timestamp: 150 },
    ],
  },
  {
    id: 'grp-3', name: 'English Masters', emoji: '🌍',
    description: 'Cùng chinh phục tiếng Anh mỗi ngày!',
    gradient: 'from-blue-500 to-cyan-400', isPublic: true, inviteCode: 'ENG-M2026', weeklyGoal: 12, createdAt: '2026-01-10',
    members: [
      { id: 'm8', name: 'Phương Nhi', avatar: '👩‍⚕️', role: 'admin', xpThisWeek: 250, lessonsThisWeek: 5, currentStreak: 18, activeToday: true, joinedAt: '2026-01-10' },
      { id: 'm9', name: 'Minh Khôi', avatar: '🧑‍🎤', role: 'member', xpThisWeek: 180, lessonsThisWeek: 4, currentStreak: 12, activeToday: true, joinedAt: '2026-01-12' },
      { id: 'm10', name: 'Văn Hùng', avatar: '🧑‍🏭', role: 'member', xpThisWeek: 90, lessonsThisWeek: 2, currentStreak: 3, activeToday: false, joinedAt: '2026-01-20' },
      { id: 'm11', name: 'Hạnh Nguyên', avatar: '👩‍🎓', role: 'member', xpThisWeek: 210, lessonsThisWeek: 5, currentStreak: 15, activeToday: true, joinedAt: '2026-01-25' },
      { id: 'm12', name: 'Tuấn Kiệt', avatar: '🧑‍💼', role: 'member', xpThisWeek: 135, lessonsThisWeek: 3, currentStreak: 8, activeToday: false, joinedAt: '2026-02-01' },
      { id: 'm13', name: 'Bích Ngọc', avatar: '👩‍🔬', role: 'member', xpThisWeek: 300, lessonsThisWeek: 6, currentStreak: 20, activeToday: true, joinedAt: '2026-02-05' },
    ],
    challenge: { title: 'Master Vocabulary', description: 'Hoàn thành tất cả bài Tiếng Anh', targetLessons: 12, currentLessons: 8, deadline: '2026-02-28', rewardXp: 120 },
    activities: [
      { id: 'c1', memberId: 'm13', memberName: 'Bích Ngọc', memberAvatar: '👩‍🔬', type: 'lesson', description: 'hoàn thành "Phrasal Verbs"', timestamp: 15 },
      { id: 'c2', memberId: 'm8', memberName: 'Phương Nhi', memberAvatar: '👩‍⚕️', type: 'streak', description: 'đạt streak 18 ngày!', timestamp: 60 },
      { id: 'c3', memberId: 'm11', memberName: 'Hạnh Nguyên', memberAvatar: '👩‍🎓', type: 'lesson', description: 'hoàn thành "Idioms for success"', timestamp: 200 },
    ],
  },
  {
    id: 'grp-4', name: 'Zen Learners', emoji: '🧘',
    description: 'Học tĩnh lặng, tiến xa bền vững',
    gradient: 'from-emerald-500 to-teal-400', isPublic: true, inviteCode: 'ZEN-L2026', weeklyGoal: 8, createdAt: '2026-02-05',
    members: [
      { id: 'm14', name: 'Lan Phương', avatar: '👩‍🏫', role: 'admin', xpThisWeek: 175, lessonsThisWeek: 4, currentStreak: 10, activeToday: true, joinedAt: '2026-02-05' },
      { id: 'm15', name: 'Trung Hiếu', avatar: '🧑‍🎤', role: 'member', xpThisWeek: 110, lessonsThisWeek: 3, currentStreak: 6, activeToday: false, joinedAt: '2026-02-08' },
      { id: 'm16', name: 'Yến Nhi', avatar: '👩‍🎓', role: 'member', xpThisWeek: 85, lessonsThisWeek: 2, currentStreak: 4, activeToday: true, joinedAt: '2026-02-12' },
    ],
    challenge: { title: 'Mindful Week', description: 'Hoàn thành 8 bài Chánh niệm', targetLessons: 8, currentLessons: 5, deadline: '2026-02-28', rewardXp: 60 },
    activities: [
      { id: 'd1', memberId: 'm14', memberName: 'Lan Phương', memberAvatar: '👩‍🏫', type: 'lesson', description: 'hoàn thành "Digital Detox"', timestamp: 50 },
      { id: 'd2', memberId: 'm16', memberName: 'Yến Nhi', memberAvatar: '👩‍🎓', type: 'joined', description: 'vừa tham gia nhóm!', timestamp: 240 },
    ],
  },
];

export const initialGroupInvites: GroupInvite[] = [
  { id: 'inv-1', groupId: 'grp-3', groupName: 'English Masters', groupEmoji: '🌍', inviterName: 'Phương Nhi', inviterAvatar: '👩‍⚕️', memberCount: 6 },
];

export function formatTimeAgo(minutes: number): string {
  if (minutes < 1) return 'Vừa xong';
  if (minutes < 60) return `${minutes} phút trước`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} giờ trước`;
  return `${Math.floor(minutes / 1440)} ngày trước`;
}

export function generateInviteCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `ML-${code}`;
}

// ══════════════ MYSTIC SYSTEM (Huyền Học) ══════════════

export interface MysticTitle {
  minLevel: number;
  maxLevel: number;
  title: string;
  realm: string;
  symbol: string;
  auraColor: string;
  description: string;
}

export const mysticTitles: MysticTitle[] = [
  { minLevel: 1, maxLevel: 2, title: 'Phàm Nhân', realm: 'Nhân Giới', symbol: '☽', auraColor: '#9ca3af', description: 'Mới bước chân vào con đường tu luyện tri thức' },
  { minLevel: 3, maxLevel: 4, title: 'Luyện Khí', realm: 'Sơ Cấp', symbol: '☿', auraColor: '#60a5fa', description: 'Bắt đầu cảm nhận dòng chảy tri thức' },
  { minLevel: 5, maxLevel: 6, title: 'Trúc Cơ', realm: 'Trung Cấp', symbol: '♃', auraColor: '#34d399', description: 'Nền tảng tri thức đã vững chắc' },
  { minLevel: 7, maxLevel: 8, title: 'Kim Đan', realm: 'Cao Cấp', symbol: '☉', auraColor: '#fbbf24', description: 'Tri thức kết tinh thành Kim Đan rực rỡ' },
  { minLevel: 9, maxLevel: 10, title: 'Nguyên Anh', realm: 'Đỉnh Cấp', symbol: '♄', auraColor: '#f472b6', description: 'Nguyên Anh tri thức đã thành hình' },
  { minLevel: 11, maxLevel: 14, title: 'Hóa Thần', realm: 'Siêu Phàm', symbol: '♆', auraColor: '#a78bfa', description: 'Thần thức hòa vào vạn vật tri thức' },
  { minLevel: 15, maxLevel: 18, title: 'Đại Thừa', realm: 'Bán Thần', symbol: '♅', auraColor: '#e879f9', description: 'Đạt đến cảnh giới Đại Thừa uyên bác' },
  { minLevel: 19, maxLevel: 99, title: 'Độ Kiếp', realm: 'Thần Giới', symbol: '✧', auraColor: '#fde68a', description: 'Vượt qua kiếp nạn, phi thăng thành Thần Tri Thức' },
];

export function getMysticTitle(level: number): MysticTitle {
  return mysticTitles.find(t => level >= t.minLevel && level <= t.maxLevel) || mysticTitles[0];
}

// Ngũ Hành (Five Elements)
export interface SpiritElement {
  id: string;
  name: string;
  hanzi: string;
  symbol: string;
  color: string;
  gradient: string;
  bgGradient: string;
  description: string;
  trait: string;
  associatedSkills: string[];
}

export const spiritElements: SpiritElement[] = [
  {
    id: 'kim', name: 'Kim', hanzi: '金', symbol: '🜚',
    color: '#fbbf24', gradient: 'from-amber-400 to-yellow-300', bgGradient: 'from-amber-50 to-yellow-50',
    description: 'Sắc bén, quyết đoán, tinh anh',
    trait: 'Tư duy logic & tổ chức',
    associatedSkills: ['productivity', 'coding'],
  },
  {
    id: 'moc', name: 'Mộc', hanzi: '木', symbol: '🜃',
    color: '#10b981', gradient: 'from-emerald-400 to-green-300', bgGradient: 'from-emerald-50 to-green-50',
    description: 'Sinh trưởng, kiên nhẫn, nuôi dưỡng',
    trait: 'Sáng tạo & phát triển nội tâm',
    associatedSkills: ['design', 'mindfulness'],
  },
  {
    id: 'thuy', name: 'Thủy', hanzi: '水', symbol: '🜄',
    color: '#3b82f6', gradient: 'from-blue-400 to-cyan-300', bgGradient: 'from-blue-50 to-cyan-50',
    description: 'Uyển chuyển, sâu sắc, kết nối',
    trait: 'Giao tiếp & ngôn ngữ',
    associatedSkills: ['communication', 'english'],
  },
  {
    id: 'hoa', name: 'Hỏa', hanzi: '火', symbol: '🜂',
    color: '#ef4444', gradient: 'from-red-400 to-orange-300', bgGradient: 'from-red-50 to-orange-50',
    description: 'Nhiệt huyết, đam mê, khai sáng',
    trait: 'Đam mê & năng lượng học tập',
    associatedSkills: [],
  },
  {
    id: 'tho', name: 'Thổ', hanzi: '土', symbol: '🜁',
    color: '#a16207', gradient: 'from-amber-600 to-yellow-500', bgGradient: 'from-amber-50 to-stone-50',
    description: 'Cân bằng, vững chắc, toàn diện',
    trait: 'Phát triển toàn diện',
    associatedSkills: [],
  },
];

export function getSpiritElement(completedLessons: string[]): SpiritElement {
  if (completedLessons.length === 0) return spiritElements[3]; // Hỏa
  const catCounts: Record<string, number> = {};
  allLessons.forEach(l => {
    if (completedLessons.includes(l.id)) {
      catCounts[l.categoryId] = (catCounts[l.categoryId] || 0) + 1;
    }
  });
  const cats = Object.keys(catCounts);
  if (cats.length >= 4) return spiritElements[4]; // Thổ = balanced
  const topCat = Object.entries(catCounts).sort(([,a], [,b]) => b - a)[0]?.[0];
  for (const elem of spiritElements) {
    if (elem.associatedSkills.includes(topCat || '')) return elem;
  }
  return spiritElements[3]; // Hỏa
}

// Moon Phase
export function getMoonPhase(date: Date = new Date()): { name: string; emoji: string; energy: string } {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const jd = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day - 1524.5;
  const moonAge = ((jd - 2451550.1) / 29.530588853) % 1;
  const phase = moonAge < 0 ? moonAge + 1 : moonAge;
  if (phase < 0.0625) return { name: 'Trăng Non', emoji: '🌑', energy: 'Khởi đầu mới — gieo hạt tri thức' };
  if (phase < 0.1875) return { name: 'Trăng Lưỡi Liềm', emoji: '🌒', energy: 'Năng lượng tăng — mở rộng nhận thức' };
  if (phase < 0.3125) return { name: 'Bán Nguyệt Đầu', emoji: '🌓', energy: 'Quyết tâm — vượt qua thử thách' };
  if (phase < 0.4375) return { name: 'Trăng Khuyết', emoji: '🌔', energy: 'Tích lũy — tri thức đang chín muồi' };
  if (phase < 0.5625) return { name: 'Trăng Tròn', emoji: '🌕', energy: 'Viên mãn — thời điểm giác ngộ tốt nhất' };
  if (phase < 0.6875) return { name: 'Trăng Khuyết Sau', emoji: '🌖', energy: 'Chia sẻ — truyền tri thức cho người khác' };
  if (phase < 0.8125) return { name: 'Bán Nguyệt Cuối', emoji: '🌗', energy: 'Chiêm nghiệm — nhìn lại và đúc kết' };
  if (phase < 0.9375) return { name: 'Trăng Tàn', emoji: '🌘', energy: 'Buông bỏ — giải phóng kiến thức cũ' };
  return { name: 'Trăng Non', emoji: '🌑', energy: 'Khởi đầu mới — gieo hạt tri thức' };
}

// Oracle Cards (Quẻ Ngày)
export interface OracleCard {
  id: number;
  title: string;
  message: string;
  advice: string;
  element: string;
  symbol: string;
  luckySkill: string;
}

export const oracleCards: OracleCard[] = [
  { id: 1, title: 'Quẻ Càn — Trời', message: 'Trời hành kiện, quân tử tự cường bất tức.', advice: 'Hãy dồn hết năng lượng vào việc học — vũ trụ đang đồng hành cùng bạn.', element: 'kim', symbol: '☰', luckySkill: 'productivity' },
  { id: 2, title: 'Quẻ Khôn — Đất', message: 'Đất dày chứa vật, đức hạnh chở muôn loài.', advice: 'Xây nền tảng vững chắc. Kiến thức cơ bản hôm nay là sức mạnh ngày mai.', element: 'tho', symbol: '☷', luckySkill: 'mindfulness' },
  { id: 3, title: 'Quẻ Chấn — Sấm', message: 'Sấm động vạn vật, tinh thần trỗi dậy.', advice: 'Một bước đột phá đang đến! Hãy dũng cảm bắt đầu kỹ năng mới.', element: 'moc', symbol: '☳', luckySkill: 'coding' },
  { id: 4, title: 'Quẻ Tốn — Gió', message: 'Gió nhẹ thổi qua, tri thức lan xa.', advice: 'Chia sẻ kiến thức với người khác — gió sẽ mang phước lành trở về.', element: 'moc', symbol: '☴', luckySkill: 'communication' },
  { id: 5, title: 'Quẻ Khảm — Nước', message: 'Nước chảy không ngừng, uyển chuyển qua mọi chướng ngại.', advice: 'Đừng cố hiểu tất cả ngay — hãy để tri thức thấm dần như nước.', element: 'thuy', symbol: '☵', luckySkill: 'english' },
  { id: 6, title: 'Quẻ Ly — Lửa', message: 'Lửa sáng soi đường, khai mở trí tuệ.', advice: 'Đam mê đang bùng cháy! Hãy theo đuổi kỹ năng bạn yêu thích nhất.', element: 'hoa', symbol: '☲', luckySkill: 'design' },
  { id: 7, title: 'Quẻ Cấn — Núi', message: 'Núi cao vững chãi, tĩnh tọa quán chiếu.', advice: 'Dành 5 phút thiền trước khi học — tâm tĩnh thì trí sáng.', element: 'tho', symbol: '☶', luckySkill: 'mindfulness' },
  { id: 8, title: 'Quẻ Đoài — Hồ', message: 'Hồ nước tĩnh lặng phản chiếu chân lý.', advice: 'Giao tiếp từ trái tim. Lắng nghe nhiều hơn nói — đó là trí tuệ thật sự.', element: 'thuy', symbol: '☱', luckySkill: 'communication' },
  { id: 9, title: 'Bát Quái Hòa', message: 'Âm dương hài hòa, vạn sự hanh thông.', advice: 'Hôm nay hãy cân bằng: logic, sáng tạo, và tĩnh lặng.', element: 'tho', symbol: '☯', luckySkill: 'productivity' },
  { id: 10, title: 'Thiên Cơ Khai', message: 'Thiên cơ bất khả lộ, duy trí giả tự ngộ.', advice: 'Câu trả lời nằm trong bài học tiếp theo. Hãy mở lòng đón nhận.', element: 'kim', symbol: '✦', luckySkill: 'coding' },
  { id: 11, title: 'Long Phi Tại Thiên', message: 'Rồng bay trên trời, đại cát đại lợi.', advice: 'Vận may ủng hộ — hoàn thành tất cả bài học hôm nay để nhận phước lành!', element: 'hoa', symbol: '龍', luckySkill: 'productivity' },
  { id: 12, title: 'Phượng Hoàng Tái Sinh', message: 'Phượng hoàng niết bàn, tái sinh từ tro tàn.', advice: 'Sai lầm không phải thất bại — mỗi lần sai là một lần tái sinh mạnh mẽ hơn.', element: 'hoa', symbol: '鳳', luckySkill: 'design' },
];

export function getDailyOracle(date: Date = new Date()): OracleCard {
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  return oracleCards[dayOfYear % oracleCards.length];
}

// ══════════════ ADVANCED GAMIFICATION ══════════════

// ── Daily Quests ──
export type QuestType = 'complete_lessons' | 'earn_xp' | 'streak' | 'category' | 'time' | 'format';

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: QuestType;
  target: number;
  reward: number;
  categoryId?: string;
  format?: LessonFormat;
}

const QUEST_POOL: Omit<DailyQuest, 'id'>[] = [
  { title: 'Siêng Năng', description: 'Hoàn thành 2 bài học', icon: '📚', type: 'complete_lessons', target: 2, reward: 30 },
  { title: 'Người Chăm Chỉ', description: 'Hoàn thành 3 bài học', icon: '🔥', type: 'complete_lessons', target: 3, reward: 50 },
  { title: 'Thợ Săn XP', description: 'Kiếm 80 XP hôm nay', icon: '⚡', type: 'earn_xp', target: 80, reward: 25 },
  { title: 'XP Tycoon', description: 'Kiếm 150 XP hôm nay', icon: '💰', type: 'earn_xp', target: 150, reward: 40 },
  { title: 'Giữ Lửa', description: 'Duy trì streak hôm nay', icon: '🔥', type: 'streak', target: 1, reward: 20 },
  { title: 'Đa Năng', description: 'Học 2 kỹ năng khác nhau', icon: '🎯', type: 'category', target: 2, reward: 35 },
  { title: 'Khám Phá', description: 'Học 1 bài Tư duy sáng tạo', icon: '🎨', type: 'category', target: 1, reward: 20, categoryId: 'design' },
  { title: 'Luyện Code', description: 'Học 1 bài Lập trình', icon: '💻', type: 'category', target: 1, reward: 20, categoryId: 'coding' },
  { title: 'Nói Hay', description: 'Học 1 bài Giao tiếp', icon: '💬', type: 'category', target: 1, reward: 20, categoryId: 'communication' },
  { title: 'Zen Master', description: 'Học 1 bài Chánh niệm', icon: '🧘', type: 'category', target: 1, reward: 20, categoryId: 'mindfulness' },
  { title: 'Flashcard Pro', description: 'Hoàn thành 1 bài Flashcard', icon: '🃏', type: 'format', target: 1, reward: 25, format: 'flashcard' },
  { title: 'Video Learner', description: 'Xem 1 bài Video', icon: '🎬', type: 'format', target: 1, reward: 25, format: 'video' },
  { title: 'Tai Thính', description: 'Nghe 1 bài Audio', icon: '🎧', type: 'format', target: 1, reward: 25, format: 'audio' },
  { title: 'Năng Suất Sáng', description: 'Học 1 bài trước 12h trưa', icon: '☀️', type: 'time', target: 12, reward: 15 },
  { title: 'Học Đêm', description: 'Học 1 bài sau 20h', icon: '🌙', type: 'time', target: 20, reward: 15 },
];

export function generateDailyQuests(date: Date = new Date()): DailyQuest[] {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const shuffled = [...QUEST_POOL].sort((a, b) => {
    const ha = Math.sin(seed * 0.1 + QUEST_POOL.indexOf(a)) * 10000;
    const hb = Math.sin(seed * 0.1 + QUEST_POOL.indexOf(b)) * 10000;
    return (ha - Math.floor(ha)) - (hb - Math.floor(hb));
  });
  const picked: typeof shuffled = [];
  const usedTypes = new Set<string>();
  for (const q of shuffled) {
    if (picked.length >= 3) break;
    const key = q.categoryId || q.format || q.type;
    if (!usedTypes.has(key)) {
      usedTypes.add(key);
      picked.push(q);
    }
  }
  while (picked.length < 3) picked.push(shuffled[picked.length]);
  return picked.map((q, i) => ({ ...q, id: `quest-${seed}-${i}` }));
}

// ── XP Multiplier ──
export function getXpMultiplier(streak: number): { multiplier: number; label: string; color: string; emoji: string } {
  if (streak >= 30) return { multiplier: 2.0, label: '2x Combo!', color: '#ef4444', emoji: '🔥🔥🔥' };
  if (streak >= 14) return { multiplier: 1.5, label: '1.5x Combo', color: '#f97316', emoji: '🔥🔥' };
  if (streak >= 7) return { multiplier: 1.25, label: '1.25x Combo', color: '#eab308', emoji: '🔥' };
  if (streak >= 3) return { multiplier: 1.1, label: '1.1x Combo', color: '#84cc16', emoji: '✨' };
  return { multiplier: 1.0, label: '1x', color: '#9ca3af', emoji: '' };
}

// ── Skill Mastery Tiers ──
export interface SkillTier {
  name: string;
  minPercent: number;
  maxPercent: number;
  icon: string;
  color: string;
  gradient: string;
  description: string;
}

export const skillTiers: SkillTier[] = [
  { name: 'Mới bắt đầu', minPercent: 0, maxPercent: 0, icon: '🌱', color: '#9ca3af', gradient: 'from-gray-300 to-gray-400', description: 'Chưa bắt đầu' },
  { name: 'Sơ cấp', minPercent: 1, maxPercent: 25, icon: '🥉', color: '#a16207', gradient: 'from-amber-600 to-amber-500', description: 'Đã biết cơ bản' },
  { name: 'Trung cấp', minPercent: 26, maxPercent: 50, icon: '🥈', color: '#6b7280', gradient: 'from-gray-400 to-gray-500', description: 'Nắm vững nền tảng' },
  { name: 'Cao cấp', minPercent: 51, maxPercent: 75, icon: '🥇', color: '#eab308', gradient: 'from-yellow-400 to-amber-400', description: 'Thành thạo kỹ năng' },
  { name: 'Bậc thầy', minPercent: 76, maxPercent: 99, icon: '💎', color: '#8b5cf6', gradient: 'from-violet-500 to-purple-500', description: 'Gần hoàn thiện' },
  { name: 'Đại sư', minPercent: 100, maxPercent: 100, icon: '👑', color: '#f59e0b', gradient: 'from-amber-400 to-orange-400', description: 'Hoàn thiện xuất sắc!' },
];

export function getSkillTier(percent: number): SkillTier {
  if (percent >= 100) return skillTiers[5];
  if (percent >= 76) return skillTiers[4];
  if (percent >= 51) return skillTiers[3];
  if (percent >= 26) return skillTiers[2];
  if (percent >= 1) return skillTiers[1];
  return skillTiers[0];
}

// ── Daily Login Rewards ──
export interface DailyReward {
  day: number;
  xp: number;
  icon: string;
  label: string;
  isMilestone: boolean;
}

export const dailyRewards: DailyReward[] = [
  { day: 1, xp: 10, icon: '🎁', label: 'Ngày 1', isMilestone: false },
  { day: 2, xp: 15, icon: '🎁', label: 'Ngày 2', isMilestone: false },
  { day: 3, xp: 20, icon: '🎁', label: 'Ngày 3', isMilestone: false },
  { day: 4, xp: 25, icon: '🎁', label: 'Ngày 4', isMilestone: false },
  { day: 5, xp: 30, icon: '🎁', label: 'Ngày 5', isMilestone: false },
  { day: 6, xp: 40, icon: '🎁', label: 'Ngày 6', isMilestone: false },
  { day: 7, xp: 75, icon: '🏆', label: 'Tuần!', isMilestone: true },
];

// Constellations for header
export const constellations = [
  { stars: [{ x: 15, y: 20 }, { x: 22, y: 12 }, { x: 30, y: 18 }, { x: 37, y: 10 }, { x: 44, y: 16 }], lines: [[0,1],[1,2],[2,3],[3,4]] as [number,number][] },
  { stars: [{ x: 65, y: 14 }, { x: 72, y: 12 }, { x: 79, y: 14 }], lines: [[0,1],[1,2]] as [number,number][] },
  { stars: [{ x: 88, y: 22 }, { x: 92, y: 15 }, { x: 96, y: 20 }, { x: 92, y: 26 }], lines: [[0,1],[1,2],[2,3],[3,0]] as [number,number][] },
];
