import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play, Pause, Heart, MessageCircle, Bookmark, BookmarkCheck,
  ChevronDown, Volume2, VolumeX, Sparkles, Zap,
  Eye, CheckCircle2, X, ArrowLeft, GraduationCap, Target, Brain,
  RotateCcw, BookOpen, Lightbulb, PenLine, Star, Clock,
  Send, ThumbsUp, ChevronRight, Repeat2, Layers,
  Bell, StickyNote, Search, TrendingUp, History, Hash, Filter,
  PlayCircle, Users, Flame, Trash2, Copy, Edit3, Check,
  FileText, SkipForward, Tag, Pencil, Download,
  ThumbsDown, Pin, ShieldCheck, HelpCircle, AtSign,
  ChevronUp, MoreHorizontal, Flag, Award, Reply, SmilePlus,
  ArrowUp, MessageSquare, BadgeCheck, CircleHelp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { categories } from '../data';

/* ═══════════════════════════════════════════════════════════════
   ENHANCED SHORT VIDEO DATA MODEL FOR MICRO-LEARNING
   ═══════════════════════════════════════════════════════════════ */
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

interface QuickQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface KnowledgeCard {
  timestampSec: number;
  emoji: string;
  text: string;
}

interface MockComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  dislikes?: number;
  time: string;
  isInstructor?: boolean;
  isPinned?: boolean;
  isVerifiedAnswer?: boolean;
  isQuestion?: boolean;
  sameQuestionCount?: number;
  timestampRef?: number;
  reactions?: Record<string, number>;
  replies?: MockComment[];
  level?: number;
  badge?: string;
  isHearted?: boolean;
}

interface ShortVideo {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
  thumbnail: string;
  durationSec: number;
  author: string;
  authorAvatar: string;
  authorTitle: string;
  likes: number;
  comments: MockComment[];
  shares: number;
  views: number;
  xp: number;
  difficulty: Difficulty;
  skillTags: string[];
  keyPoints: string[];
  learningObjective: string;
  knowledgeCards: KnowledgeCard[];
  quickQuiz?: QuickQuizQuestion;
  relatedLessonId?: string;
  seriesName?: string;
  seriesEp?: number;
}

/* ═══ MOCK DATA — 12 short videos with rich learning content ═══ */
const MOCK_SHORTS: ShortVideo[] = [
  {
    id: 'short-1',
    title: 'Quy tắc 2 phút thay đổi cuộc sống',
    description: 'Nếu một việc mất dưới 2 phút, hãy làm ngay! Đây là quy tắc đơn giản nhưng cực kỳ hiệu quả từ David Allen giúp bạn giảm trì hoãn tức thì.',
    categoryId: 'productivity',
    categoryName: 'Quản lý thời gian',
    categoryIcon: '🎯',
    categoryColor: '#FF6B35',
    thumbnail: 'https://images.unsplash.com/photo-1768839720567-e8bd39b38396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB0aW1lJTIwbWFuYWdlbWVudCUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzE5Mjg5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 63,
    author: 'Coach Minh',
    authorAvatar: '👨‍🏫',
    authorTitle: 'Productivity Coach • 8 năm kinh nghiệm',
    likes: 2431,
    shares: 543,
    views: 45200,
    xp: 15,
    difficulty: 'beginner',
    skillTags: ['Quản lý thời gian', 'Thói quen'],
    keyPoints: ['Việc < 2 phút → Làm ngay', 'Giảm mental load đáng kể', 'Tạo momentum hành động mạnh mẽ'],
    learningObjective: 'Áp dụng ngay quy tắc 2 phút để giảm trì hoãn',
    knowledgeCards: [
      { timestampSec: 15, emoji: '💡', text: 'Trì hoãn thường bắt đầu từ những việc nhỏ bị tích tụ' },
      { timestampSec: 35, emoji: '⚡', text: 'Trung bình chúng ta trì hoãn 40+ việc nhỏ mỗi ngày' },
      { timestampSec: 52, emoji: '🎯', text: 'Bắt đầu ngay sau khi xem video: tìm 1 việc < 2 phút và làm!' },
    ],
    quickQuiz: {
      question: 'Theo quy tắc 2 phút, khi nào bạn nên làm ngay một việc?',
      options: ['Khi bạn rảnh', 'Khi việc đó mất dưới 2 phút', 'Khi sếp yêu cầu', 'Khi deadline gần'],
      correctIndex: 1,
      explanation: 'Quy tắc 2 phút của David Allen: nếu việc đó mất dưới 2 phút để hoàn thành, hãy làm ngay thay vì ghi chú hoặc lên lịch.',
    },
    relatedLessonId: 'prod-1',
    seriesName: 'Productivity Hacks',
    seriesEp: 1,
    comments: [
      { id: 'c3', author: 'Coach Minh', avatar: '👨‍🏫', text: 'Cảm ơn mọi người! Nhớ bắt đầu với 3 việc nhỏ mỗi ngày nhé 🎯 Ai đã thử rồi thì share kết quả ở đây nha!', likes: 289, dislikes: 2, time: '1 giờ trước', isInstructor: true, isPinned: true, isHearted: true, level: 42, badge: '🏆', reactions: { '🔥': 45, '💯': 32, '🙌': 18 }, replies: [
        { id: 'c3r1', author: 'Thanh', avatar: '🧑', text: '@Coach Minh Dạ em đã thử 1 tuần rồi ạ! Rửa bát xong liền thay vì để chồng đống, dọn bàn làm việc ngay khi thấy bừa. Thấy nhẹ đầu hẳn 😊', likes: 34, time: '45 phút trước', level: 8 },
        { id: 'c3r2', author: 'Hoàng', avatar: '👨', text: '@Thanh Mình cũng vậy! Reply email ngay thay vì "lát nữa reply". Game changer thật sự', likes: 21, time: '30 phút trước', level: 12 },
        { id: 'c3r3', author: 'Coach Minh', avatar: '👨‍🏫', text: '@Thanh @Hoàng Xuất sắc! Đó chính là tinh thần của quy tắc này. Keep going! 💪', likes: 56, time: '20 phút trước', isInstructor: true, level: 42, isHearted: true },
      ]},
      { id: 'c1', author: 'Thanh', avatar: '🧑', text: 'Mình đã áp dụng 1 tuần, giảm stress rõ rệt! Trước đây cứ nhìn đống việc nhỏ mà ngại, giờ cứ dưới 2 phút là làm luôn.', likes: 145, dislikes: 1, time: '2 giờ trước', level: 8, reactions: { '💡': 12, '👏': 8 }, replies: [
        { id: 'c1r1', author: 'Lan', avatar: '👩‍🎓', text: 'Hay quá bạn! Cho mình hỏi bạn theo dõi thói quen này bằng app gì vậy?', likes: 8, time: '1 giờ trước', isQuestion: true, level: 5 },
        { id: 'c1r2', author: 'Thanh', avatar: '🧑', text: '@Lan Mình dùng Habitica, gamify luôn nên thấy vui hơn 😄', likes: 15, time: '50 phút trước', level: 8 },
      ]},
      { id: 'c2', author: 'Mai', avatar: '👩', text: 'Tip này hay quá, đơn giản mà hiệu quả. Nhưng cho em hỏi: nếu việc đó mất đúng 2 phút thì có nên làm ngay không ạ? 🤔', likes: 67, time: '5 giờ trước', isQuestion: true, sameQuestionCount: 24, level: 6, replies: [
        { id: 'c2r1', author: 'Coach Minh', avatar: '👨‍🏫', text: '@Mai Câu hỏi hay! Đúng 2 phút hay ít hơn đều nên làm ngay. Mốc 2 phút chỉ là ước lượng thôi, quan trọng là cảm giác "việc nhỏ, làm ngay" 👍', likes: 178, time: '4 giờ trước', isInstructor: true, isVerifiedAnswer: true, level: 42 },
      ]},
      { id: 'c20', author: 'Đức', avatar: '🧔', text: 'Video hay nhưng nên thêm ví dụ thực tế hơn. Phút 0:35 nói về 40+ việc nhỏ mỗi ngày — con số này lấy từ nghiên cứu nào vậy?', likes: 34, dislikes: 3, time: '3 giờ trước', timestampRef: 35, level: 15, badge: '📚', reactions: { '🤔': 7 } },
      { id: 'c21', author: 'Phương Anh', avatar: '👧', text: 'Mình là sinh viên, áp dụng cho việc ôn bài: mỗi lần thấy bài tập nhỏ dưới 2p thì giải luôn thay vì để dồn. Kết quả là không còn stress trước thi nữa! ✨', likes: 89, time: '6 giờ trước', level: 10, reactions: { '🎓': 14, '💪': 9 } },
      { id: 'c22', author: 'Minh Tuấn', avatar: '👨‍💼', text: 'Mình share cho team xem, giờ cả team inbox clean hơn hẳn 🧹', likes: 42, time: '8 giờ trước', level: 18, badge: '⭐' },
    ],
  },
  {
    id: 'short-2',
    title: 'Cách nói "Không" mà vẫn được yêu quý',
    description: 'Bạn sợ từ chối? 3 công thức nói "Không" lịch sự nhưng dứt khoát mà ai cũng nên biết.',
    categoryId: 'communication',
    categoryName: 'Giao tiếp hiệu quả',
    categoryIcon: '💬',
    categoryColor: '#4ECDC4',
    thumbnail: 'https://images.unsplash.com/photo-1764874299006-bf4266427ec9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pY2F0aW9uJTIwcHJlc2VudGF0aW9uJTIwc3BlYWtpbmd8ZW58MXx8fHwxNzcxOTI4OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 75,
    author: 'Linh Nguyễn',
    authorAvatar: '👩‍💼',
    authorTitle: 'Communication Expert • TEDx Speaker',
    likes: 5120,
    shares: 892,
    views: 89100,
    xp: 20,
    difficulty: 'intermediate',
    skillTags: ['Giao tiếp', 'Assertiveness'],
    keyPoints: ['Sandwich method: khen → từ chối → đề xuất', 'Đề xuất phương án thay thế', 'Set boundary with empathy'],
    learningObjective: 'Nói "Không" dứt khoát mà không gây mất lòng',
    knowledgeCards: [
      { timestampSec: 20, emoji: '🥪', text: 'Sandwich Method: Lời khen + Từ chối + Gợi ý thay thế' },
      { timestampSec: 45, emoji: '🛡️', text: '"Boundaries are the distance at which I can love you and me simultaneously" - Prentis Hemphill' },
    ],
    quickQuiz: {
      question: 'Sandwich method gồm những bước nào?',
      options: ['Từ chối → Giải thích → Xin lỗi', 'Khen → Từ chối → Đề xuất thay thế', 'Hỏi → Suy nghĩ → Trả lời', 'Đồng ý → Trì hoãn → Từ chối'],
      correctIndex: 1,
      explanation: 'Sandwich method: Bắt đầu bằng lời cảm ơn/đánh giá cao → Từ chối rõ ràng → Đề xuất phương án thay thế.',
    },
    relatedLessonId: 'comm-3',
    comments: [
      { id: 'c4', author: 'Hùng', avatar: '👨', text: 'Mình luôn ngại nói không, giờ có công thức rồi!', likes: 67, time: '3 giờ trước' },
      { id: 'c5', author: 'Linh Nguyễn', avatar: '👩‍💼', text: 'Remember: nói "Không" với người khác = nói "Có" với bản thân ❤️', likes: 134, time: '2 giờ trước', isInstructor: true },
    ],
  },
  {
    id: 'short-3',
    title: '5 lỗi tư duy sáng tạo ai cũng mắc',
    description: 'Bạn nghĩ mình không sáng tạo? Có thể bạn đang mắc 1 trong 5 lỗi tư duy này.',
    categoryId: 'design',
    categoryName: 'Tư duy sáng tạo',
    categoryIcon: '🎨',
    categoryColor: '#FF6B6B',
    thumbnail: 'https://images.unsplash.com/photo-1614995008867-32eef7bff38c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbnN0b3JtJTIwY3JlYXRpdmUlMjBpZGVhcyUyMHdoaXRlYm9hcmR8ZW58MXx8fHwxNzcxOTI5NDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 82,
    author: 'Anh Khoa',
    authorAvatar: '🧑‍🎨',
    authorTitle: 'Design Lead @ FPT • Author "Sáng Tạo Mỗi Ngày"',
    likes: 3890,
    shares: 678,
    views: 67300,
    xp: 20,
    difficulty: 'intermediate',
    skillTags: ['Sáng tạo', 'Tư duy phản biện'],
    keyPoints: ['Functional fixedness: chỉ thấy 1 cách dùng', 'Confirmation bias: chỉ tìm bằng chứng ủng hộ', 'Fear of failure: sợ sai nên không thử'],
    learningObjective: 'Nhận diện 5 cognitive bias cản trở sáng tạo',
    knowledgeCards: [
      { timestampSec: 18, emoji: '🔒', text: 'Functional fixedness: Thí nghiệm hộp đinh → mọi người chỉ thấy hộp là "hộp"' },
      { timestampSec: 40, emoji: '🧠', text: 'Creativity is not a talent. It\'s a way of operating - John Cleese' },
      { timestampSec: 65, emoji: '🚀', text: 'Bài tập: Tìm 10 cách dùng khác nhau của 1 cây bút trong 2 phút' },
    ],
    relatedLessonId: 'design-2',
    seriesName: 'Unlock Creativity',
    seriesEp: 1,
    comments: [
      { id: 'c6', author: 'Phương', avatar: '👩', text: 'Bài tập 10 cách dùng bút thú vị lắm! Mình tìm được 7 cách 😅', likes: 38, time: '4 giờ trước' },
    ],
  },
  {
    id: 'short-4',
    title: 'Flexbox trong 60 giây',
    description: 'Hiểu flexbox chỉ trong 60 giây! Không cần đọc docs dài dòng, chỉ cần nhớ 3 property.',
    categoryId: 'coding',
    categoryName: 'Lập trình cơ bản',
    categoryIcon: '💻',
    categoryColor: '#845EC2',
    thumbnail: 'https://images.unsplash.com/photo-1607971422532-73f9d45d7a47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGRldmVsb3BlciUyMGxhcHRvcHxlbnwxfHx8fDE3NzE4MzI3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 60,
    author: 'Dev Hùng',
    authorAvatar: '👨‍💻',
    authorTitle: 'Senior Frontend Dev • Google DSC Lead',
    likes: 7650,
    shares: 1240,
    views: 124500,
    xp: 15,
    difficulty: 'beginner',
    skillTags: ['CSS', 'Frontend'],
    keyPoints: ['display: flex — kích hoạt flex container', 'justify-content — căn ngang', 'align-items — căn dọc'],
    learningObjective: 'Căn chỉnh layout với 3 property Flexbox cơ bản',
    knowledgeCards: [
      { timestampSec: 12, emoji: '📦', text: 'Flex container = cha, Flex items = con' },
      { timestampSec: 30, emoji: '↔️', text: 'justify-content: center | space-between | flex-end' },
      { timestampSec: 48, emoji: '↕️', text: 'align-items: center | stretch | flex-start' },
    ],
    quickQuiz: {
      question: 'Property nào căn chỉnh items theo trục ngang (main axis)?',
      options: ['align-items', 'justify-content', 'flex-direction', 'align-self'],
      correctIndex: 1,
      explanation: 'justify-content căn chỉnh theo main axis (mặc định là ngang), align-items căn chỉnh theo cross axis (mặc định là dọc).',
    },
    relatedLessonId: 'code-3',
    seriesName: 'CSS Trong 60s',
    seriesEp: 1,
    comments: [
      { id: 'c8', author: 'Dev Hùng', avatar: '👨‍💻', text: 'Ep tiếp theo sẽ là Grid nhé! Stay tuned 🔥 Comment topic bạn muốn xem!', likes: 301, time: '30 phút trước', isInstructor: true, isPinned: true, isHearted: true, level: 35, badge: '💻', reactions: { '🔥': 52, '💯': 23 }, replies: [
        { id: 'c8r1', author: 'Tùng', avatar: '🧑', text: '@Dev Hùng Grid please! 🙏', likes: 45, time: '25 phút trước', level: 7 },
        { id: 'c8r2', author: 'Dev Hùng', avatar: '👨‍💻', text: '@Tùng Noted! Tuần sau Grid, tuần sau nữa Animations 💪', likes: 89, time: '15 phút trước', isInstructor: true, level: 35, isHearted: true },
      ]},
      { id: 'c7', author: 'Tùng', avatar: '🧑', text: 'Cuối cùng cũng hiểu flexbox!! 60 giây ngon hơn 60 phút đọc docs 😂', likes: 256, time: '1 giờ trước', level: 7, timestampRef: 30, reactions: { '🧠': 18, '😂': 14 } },
      { id: 'c30', author: 'Linh Dev', avatar: '👩', text: 'flex-wrap với flex-shrink khác nhau thế nào ạ? 🤔', likes: 78, time: '2 giờ trước', isQuestion: true, sameQuestionCount: 31, level: 6, replies: [
        { id: 'c30r1', author: 'Dev Hùng', avatar: '👨‍💻', text: '@Linh Dev flex-wrap: items xuống dòng. flex-shrink: item co lại. Video tiếp giải thích kỹ hơn! 📐', likes: 134, time: '1.5 giờ trước', isInstructor: true, isVerifiedAnswer: true, level: 35 },
      ]},
    ],
  },
  {
    id: 'short-5',
    title: 'Hít thở 4-7-8: Ngủ trong 1 phút',
    description: 'Kỹ thuật thở 4-7-8 của Dr. Andrew Weil giúp bạn thư giãn và ngủ nhanh hơn. Thực hành cùng nhé!',
    categoryId: 'mindfulness',
    categoryName: 'Chánh niệm & Tập trung',
    categoryIcon: '🧘',
    categoryColor: '#2ECC71',
    thumbnail: 'https://images.unsplash.com/photo-1764192114257-ae9ecf97eb6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbWluZGZ1bG5lc3MlMjBjYWxtJTIwbmF0dXJlfGVufDF8fHx8MTc3MTg4NDY0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 72,
    author: 'Yoga Mai',
    authorAvatar: '🧘‍♀️',
    authorTitle: 'Yoga & Meditation Instructor • 500h RYT',
    likes: 9230,
    shares: 2100,
    views: 198700,
    xp: 15,
    difficulty: 'beginner',
    skillTags: ['Hít thở', 'Thư giãn'],
    keyPoints: ['Hít vào bằng mũi 4 giây', 'Nín thở giữ 7 giây', 'Thở ra bằng miệng 8 giây'],
    learningObjective: 'Thực hành kỹ thuật thở 4-7-8 để thư giãn',
    knowledgeCards: [
      { timestampSec: 10, emoji: '🫁', text: 'Kỹ thuật này kích hoạt hệ thần kinh đối giao cảm → giảm stress' },
      { timestampSec: 35, emoji: '🌙', text: 'Thực hành 2 lần/ngày trong 2 tuần để thấy hiệu quả rõ rệt' },
      { timestampSec: 58, emoji: '✨', text: 'Hãy thở cùng video này ngay bây giờ: 4...7...8...' },
    ],
    relatedLessonId: 'mind-2',
    comments: [
      { id: 'c10', author: 'Yoga Mai', avatar: '🧘‍♀️', text: 'Consistency is key! Làm mỗi tối trước khi ngủ nhé 🌙 Tag bạn bè cùng thực hành!', likes: 378, time: '5 giờ trước', isInstructor: true, isPinned: true, isHearted: true, level: 40, badge: '🧘', reactions: { '🌙': 45, '✨': 32 }, replies: [
        { id: 'c10r1', author: 'An', avatar: '👧', text: '@Yoga Mai Dạ em thực hành 3 ngày rồi, ngủ ngon hẳn! 😴', likes: 56, time: '4 giờ trước', level: 5 },
      ]},
      { id: 'c9', author: 'An', avatar: '👧', text: 'Mình ngủ ngon hơn sau 3 ngày! Phút 0:35 giải thích cơ chế khoa học rất hay', likes: 234, time: '6 giờ trước', level: 5, timestampRef: 35, reactions: { '💡': 12 } },
      { id: 'c33', author: 'Huy', avatar: '🧑', text: 'Mình bị anxiety, thở 4-7-8 có phù hợp không ạ? Sợ nín thở 7 giây thì hoảng hơn 😅', likes: 45, time: '7 giờ trước', isQuestion: true, sameQuestionCount: 67, level: 4 },
    ],
  },
  {
    id: 'short-6',
    title: '3 cụm từ tiếng Anh native hay dùng',
    description: 'Người bản ngữ nói gì thay vì "I think"? 3 cụm từ level up tiếng Anh ngay!',
    categoryId: 'english',
    categoryName: 'Tiếng Anh giao tiếp',
    categoryIcon: '🌍',
    categoryColor: '#3498DB',
    thumbnail: 'https://images.unsplash.com/photo-1565022536102-f7645c84354a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwbGVhcm5pbmclMjBzdHVkeSUyMGJvb2tzfGVufDF8fHx8MTc3MTg1MDQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 68,
    author: 'Teacher Lan',
    authorAvatar: '👩‍🏫',
    authorTitle: 'IELTS 8.5 • Cambridge CELTA',
    likes: 6780,
    shares: 1560,
    views: 156800,
    xp: 15,
    difficulty: 'intermediate',
    skillTags: ['Từ vựng', 'Spoken English'],
    keyPoints: ['"I reckon" → thay "I think" (casual)', '"Hands down" → chắc chắn, không bàn cãi', '"It slipped my mind" → quên mất rồi'],
    learningObjective: 'Sử dụng 3 cụm từ native thay thế basic English',
    knowledgeCards: [
      { timestampSec: 15, emoji: '🇬🇧', text: '"I reckon" phổ biến ở Anh & Úc, nghe tự nhiên hơn "I think"' },
      { timestampSec: 38, emoji: '✋', text: '"Hands down the best" = the absolute best, không ai bằng' },
      { timestampSec: 55, emoji: '🧠', text: 'Practice: nói thành câu trước gương 3 lần mỗi cụm từ!' },
    ],
    quickQuiz: {
      question: '"It slipped my mind" có nghĩa là gì?',
      options: ['Tôi không đồng ý', 'Tôi quên mất rồi', 'Tôi đang suy nghĩ', 'Tôi không hiểu'],
      correctIndex: 1,
      explanation: '"It slipped my mind" = "Tôi quên mất rồi", dùng thay cho "I forgot" nghe tự nhiên hơn.',
    },
    relatedLessonId: 'eng-2',
    seriesName: 'Sound Like A Native',
    seriesEp: 3,
    comments: [
      { id: 'c11', author: 'Đức', avatar: '🧑', text: '"I reckon" nghe cool quá! Dùng ngay 😎', likes: 89, time: '2 giờ trước' },
    ],
  },
  {
    id: 'short-7',
    title: 'Eisenhower Matrix: Ưu tiên đúng việc',
    description: 'Bận cả ngày nhưng không hiệu quả? Ma trận Eisenhower giúp phân biệt "quan trọng" vs "khẩn cấp".',
    categoryId: 'productivity',
    categoryName: 'Quản lý thời gian',
    categoryIcon: '🎯',
    categoryColor: '#FF6B35',
    thumbnail: 'https://images.unsplash.com/photo-1748346674126-8c0df10f2f61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMGJyYWluc3Rvcm1pbmclMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3MTkyODk0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 88,
    author: 'Coach Minh',
    authorAvatar: '👨‍🏫',
    authorTitle: 'Productivity Coach • 8 năm kinh nghiệm',
    likes: 4560,
    shares: 876,
    views: 78400,
    xp: 20,
    difficulty: 'intermediate',
    skillTags: ['Ưu tiên', 'Quản lý thời gian'],
    keyPoints: ['Q1 - Do: Quan trọng + Khẩn cấp', 'Q2 - Schedule: Quan trọng + Không khẩn', 'Q3 - Delegate: Không quan trọng + Khẩn cấp', 'Q4 - Delete: Không QT + Không khẩn'],
    learningObjective: 'Phân loại công việc bằng Eisenhower Matrix',
    knowledgeCards: [
      { timestampSec: 20, emoji: '🏛️', text: 'Eisenhower: "Cái khẩn cấp hiếm khi quan trọng, cái quan trọng hiếm khi khẩn cấp"' },
      { timestampSec: 50, emoji: '⭐', text: 'Q2 (Schedule) là quadrant quan trọng nhất — nơi tạo ra giá trị dài hạn' },
      { timestampSec: 75, emoji: '📋', text: 'Bài tập: List 5 việc đang làm → xếp vào 4 quadrants' },
    ],
    quickQuiz: {
      question: 'Quadrant nào là quan trọng nhất cho sự phát triển dài hạn?',
      options: ['Q1: Quan trọng + Khẩn cấp', 'Q2: Quan tr���ng + Không khẩn cấp', 'Q3: Không QT + Khẩn cấp', 'Q4: Không QT + Không khẩn cấp'],
      correctIndex: 1,
      explanation: 'Q2 (Important but Not Urgent) là nơi tạo giá trị dài hạn: học tập, xây dựng quan hệ, lên kế hoạch, chăm sóc sức khỏe.',
    },
    relatedLessonId: 'prod-3',
    seriesName: 'Productivity Hacks',
    seriesEp: 2,
    comments: [
      { id: 'c12', author: 'Hải', avatar: '🧑', text: 'Mình vẽ matrix trên giấy note dán lên bàn, nhìn mỗi ngày!', likes: 56, time: '3 giờ trước' },
    ],
  },
  {
    id: 'short-8',
    title: 'Morning Routine 5 phút cho người bận',
    description: 'Không cần dậy 5h sáng! Chỉ 5 phút routine này giúp bắt đầu ngày mới tràn năng lượng.',
    categoryId: 'mindfulness',
    categoryName: 'Chánh niệm & Tập trung',
    categoryIcon: '🧘',
    categoryColor: '#2ECC71',
    thumbnail: 'https://images.unsplash.com/photo-1552196634-24a18d82ac56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXRjaGluZyUyMG1vcm5pbmclMjBleGVyY2lzZXxlbnwxfHx8fDE3NzE5Mjk0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 78,
    author: 'Yoga Mai',
    authorAvatar: '🧘‍♀️',
    authorTitle: 'Yoga & Meditation Instructor • 500h RYT',
    likes: 8120,
    shares: 1890,
    views: 167200,
    xp: 20,
    difficulty: 'beginner',
    skillTags: ['Morning routine', 'Thói quen'],
    keyPoints: ['Phút 1: Stretching tại giường', 'Phút 2-3: Viết 3 điều biết ơn', 'Phút 4-5: Set intention cho ngày'],
    learningObjective: 'Thiết kế morning routine 5 phút thực tế',
    knowledgeCards: [
      { timestampSec: 15, emoji: '🌅', text: 'Routine không cần phức tạp — consistency > complexity' },
      { timestampSec: 40, emoji: '📝', text: 'Gratitude journaling giảm 25% cortisol (hormone stress)' },
      { timestampSec: 65, emoji: '🎯', text: 'Intention ≠ To-do list. Ví dụ: "Hôm nay mình sẽ kiên nhẫn hơn"' },
    ],
    relatedLessonId: 'mind-1',
    comments: [
      { id: 'c13', author: 'Linh', avatar: '👩', text: 'Đã thử 1 tuần, thấy tâm trạng buổi sáng khác hẳn ❤️', likes: 123, time: '8 giờ trước' },
    ],
  },
  {
    id: 'short-9',
    title: 'CSS Grid vs Flexbox: Khi nào dùng gì?',
    description: 'Grid hay Flexbox? 1 chiều → Flex, 2 chiều → Grid. Xem ví dụ thực tế!',
    categoryId: 'coding',
    categoryName: 'Lập trình cơ bản',
    categoryIcon: '💻',
    categoryColor: '#845EC2',
    thumbnail: 'https://images.unsplash.com/photo-1760670399462-f5e479452c27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBqYXZhc2NyaXB0JTIwcHJvZ3JhbW1pbmclMjBzY3JlZW58ZW58MXx8fHwxNzcxOTI5NDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 85,
    author: 'Dev Hùng',
    authorAvatar: '👨‍💻',
    authorTitle: 'Senior Frontend Dev • Google DSC Lead',
    likes: 5340,
    shares: 987,
    views: 98700,
    xp: 20,
    difficulty: 'intermediate',
    skillTags: ['CSS', 'Layout'],
    keyPoints: ['Flex = 1D layout (hàng hoặc cột)', 'Grid = 2D layout (hàng VÀ cột)', 'Pro tip: kết hợp cả hai!'],
    learningObjective: 'Chọn đúng Grid vs Flexbox cho mỗi use case',
    knowledgeCards: [
      { timestampSec: 20, emoji: '📐', text: 'Navbar, sidebar → Flexbox. Dashboard, gallery → Grid' },
      { timestampSec: 50, emoji: '🧩', text: 'Grid: grid-template-columns: repeat(3, 1fr) = 3 cột bằng nhau' },
      { timestampSec: 72, emoji: '💪', text: 'Real-world: dùng Grid cho page layout, Flex cho component layout' },
    ],
    relatedLessonId: 'code-4',
    seriesName: 'CSS Trong 60s',
    seriesEp: 2,
    comments: [
      { id: 'c14', author: 'Nam', avatar: '🧑', text: 'Series CSS Trong 60s hay quá! Mong có thêm ep về animation!', likes: 78, time: '4 giờ trước' },
    ],
  },
  {
    id: 'short-10',
    title: 'Nghệ thuật đàm phán: Win-Win',
    description: 'Đàm phán không phải "thắng-thua". Học cách tạo giải pháp Win-Win trong 90 giây.',
    categoryId: 'communication',
    categoryName: 'Giao tiếp hiệu quả',
    categoryIcon: '💬',
    categoryColor: '#4ECDC4',
    thumbnail: 'https://images.unsplash.com/photo-1595021247614-8920d4633d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjB3b21hbiUyMHNwZWFraW5nJTIwbWljcm9waG9uZSUyMHN0YWdlfGVufDF8fHx8MTc3MTkyOTQzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 90,
    author: 'Linh Nguyễn',
    authorAvatar: '👩‍💼',
    authorTitle: 'Communication Expert • TEDx Speaker',
    likes: 3210,
    shares: 567,
    views: 54300,
    xp: 20,
    difficulty: 'advanced',
    skillTags: ['Đàm phán', 'Leadership'],
    keyPoints: ['Hiểu needs vs wants của đối phương', 'BATNA — luôn có phương án thay thế', 'Đặt câu hỏi mở → khám phá lợi ích chung'],
    learningObjective: 'Áp dụng framework Win-Win trong đàm phán',
    knowledgeCards: [
      { timestampSec: 22, emoji: '🤝', text: 'Win-Win = cả hai bên đều cảm thấy thỏa mãn, không ai "thua"' },
      { timestampSec: 50, emoji: '🎯', text: 'BATNA = Best Alternative To a Negotiated Agreement — sức mạnh đàm phán' },
      { timestampSec: 78, emoji: '❓', text: 'Câu hỏi mở: "Điều gì quan trọng nhất với bạn trong thỏa thuận này?"' },
    ],
    relatedLessonId: 'comm-5',
    comments: [
      { id: 'c15', author: 'Tuấn', avatar: '🧑', text: 'BATNA là concept game changer! Áp dụng được cả trong cuộc sống', likes: 45, time: '5 giờ trước' },
    ],
  },
  {
    id: 'short-11',
    title: 'Pomodoro Technique: Tập trung 25 phút',
    description: 'Phương pháp Pomodoro giúp bạn tập trung sâu và tránh burnout. Đơn giản mà hiệu quả!',
    categoryId: 'productivity',
    categoryName: 'Quản lý thời gian',
    categoryIcon: '🎯',
    categoryColor: '#FF6B35',
    thumbnail: 'https://images.unsplash.com/photo-1769650796579-54c466bfba9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2N1cyUyMHN0dWR5aW5nJTIwbGlicmFyeSUyMHF1aWV0fGVufDF8fHx8MTc3MTkyOTQyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 70,
    author: 'Coach Minh',
    authorAvatar: '👨‍🏫',
    authorTitle: 'Productivity Coach • 8 năm kinh nghiệm',
    likes: 5670,
    shares: 1340,
    views: 112000,
    xp: 15,
    difficulty: 'beginner',
    skillTags: ['Focus', 'Deep work'],
    keyPoints: ['25 phút tập trung → 5 phút nghỉ', 'Sau 4 pomodoros → nghỉ dài 15-30 phút', 'Tắt notification, đặt timer vật lý'],
    learningObjective: 'Thiết lập quy trình Pomodoro cho deep work',
    knowledgeCards: [
      { timestampSec: 12, emoji: '🍅', text: 'Pomodoro = "cà chua" tiếng Ý — vì timer hình cà chua' },
      { timestampSec: 35, emoji: '🧠', text: 'Não cần nghỉ để consolidate thông tin. Nghỉ = học hiệu quả hơn' },
      { timestampSec: 55, emoji: '📱', text: 'Pro tip: để điện thoại ở phòng khác trong 25 phút focus' },
    ],
    relatedLessonId: 'prod-2',
    seriesName: 'Productivity Hacks',
    seriesEp: 3,
    comments: [
      { id: 'c16', author: 'Vy', avatar: '👩', text: 'Mình dùng Pomodoro mỗi ngày, năng suất tăng gấp đôi!', likes: 89, time: '1 giờ trước' },
    ],
  },
  {
    id: 'short-12',
    title: 'Design Thinking: 5 bước giải quyết vấn đề',
    description: 'Framework Design Thinking được Stanford, Google, Apple sử dụng. Tóm gọn 5 bước trong 80 giây.',
    categoryId: 'design',
    categoryName: 'Tư duy sáng tạo',
    categoryIcon: '🎨',
    categoryColor: '#FF6B6B',
    thumbnail: 'https://images.unsplash.com/photo-1709039549249-dd25168a8e63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3cml0aW5nJTIwam91cm5hbCUyMG5vdGVib29rJTIwcGVufGVufDF8fHx8MTc3MTkyOTQyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    durationSec: 80,
    author: 'Anh Khoa',
    authorAvatar: '🧑‍🎨',
    authorTitle: 'Design Lead @ FPT • Author "Sáng Tạo Mỗi Ngày"',
    likes: 4230,
    shares: 980,
    views: 73400,
    xp: 20,
    difficulty: 'intermediate',
    skillTags: ['Design Thinking', 'Problem Solving'],
    keyPoints: ['Empathize → Understand users deeply', 'Define → Frame the right problem', 'Ideate → Brainstorm 100 ideas', 'Prototype → Build quick & cheap', 'Test → Learn from real feedback'],
    learningObjective: 'Nắm 5 bước Design Thinking framework',
    knowledgeCards: [
      { timestampSec: 15, emoji: '❤️', text: 'Bước 1: Empathize — đặt mình vào vị trí người dùng, không assume' },
      { timestampSec: 40, emoji: '💡', text: 'Bước 3: Ideate — quantity > quality. Brainstorm 100 ý tưởng, lọc sau!' },
      { timestampSec: 65, emoji: '🔄', text: 'Design Thinking là vòng lặp, không phải đường thẳng. Fail fast, learn faster!' },
    ],
    relatedLessonId: 'design-1',
    seriesName: 'Unlock Creativity',
    seriesEp: 2,
    comments: [
      { id: 'c17', author: 'Khánh', avatar: '🧑', text: 'Áp dụng cho startup của mình, thay đổi cách tiếp cận hoàn toàn!', likes: 67, time: '7 giờ trước' },
    ],
  },
];

/* ═══ DIFFICULTY CONFIG ═══ */
const DIFF_CONFIG: Record<Difficulty, { label: string; color: string; bg: string; icon: string }> = {
  beginner: { label: 'Cơ bản', color: '#2ECC71', bg: 'rgba(46,204,113,0.15)', icon: '🌱' },
  intermediate: { label: 'Trung bình', color: '#F39C12', bg: 'rgba(243,156,18,0.15)', icon: '⚡' },
  advanced: { label: 'Nâng cao', color: '#E74C3C', bg: 'rgba(231,76,60,0.15)', icon: '🔥' },
};

/* ═══ FORMAT HELPERS ═══ */
function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}
function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

/* ═══ SPACED REPETITION CONFIG (Ebbinghaus curve) ═══ */
const SR_INTERVALS = [
  { label: '1 giờ', emoji: '⏰', hours: 1, retentionPct: 90 },
  { label: '6 giờ', emoji: '🌤', hours: 6, retentionPct: 75 },
  { label: '1 ngày', emoji: '📅', hours: 24, retentionPct: 60 },
  { label: '3 ngày', emoji: '📆', hours: 72, retentionPct: 45 },
  { label: '7 ngày', emoji: '🗓', hours: 168, retentionPct: 30 },
];

/* ═══ LEARNING REACTIONS ═══ */
const LEARNING_REACTIONS = [
  { id: 'aha', emoji: '💡', label: 'Aha!' },
  { id: 'fire', emoji: '🔥', label: 'Hay quá' },
  { id: 'brain', emoji: '🧠', label: 'Khó' },
  { id: 'review', emoji: '🔄', label: 'Cần ôn' },
  { id: 'apply', emoji: '🚀', label: 'Áp dụng ngay' },
];

/* ═══ PLAYBACK SPEEDS ═══ */
const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/* ═══ COLLECTIONS (grouped playlists like TikTok) ═══ */
interface VideoCollection {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  color: string;
  icon: string;
  videoIds: string[];
  author: string;
  authorAvatar: string;
  totalViews: number;
  tags: string[];
}

const MOCK_COLLECTIONS: VideoCollection[] = [
  {
    id: 'col-1',
    title: 'Productivity Hacks',
    description: 'Bộ sưu tập các mẹo năng suất hiệu quả nhất từ Coach Minh',
    thumbnail: MOCK_SHORTS[0].thumbnail,
    color: '#FF6B35',
    icon: '🎯',
    videoIds: ['short-1', 'short-7', 'short-11'],
    author: 'Coach Minh',
    authorAvatar: '👨‍🏫',
    totalViews: 235600,
    tags: ['Năng suất', 'Thói quen', 'Quản lý thời gian'],
  },
  {
    id: 'col-2',
    title: 'CSS Trong 60s',
    description: 'Học CSS nhanh gọn — mỗi video chỉ 60 giây!',
    thumbnail: MOCK_SHORTS[3].thumbnail,
    color: '#845EC2',
    icon: '💻',
    videoIds: ['short-4', 'short-9'],
    author: 'Dev Hùng',
    authorAvatar: '👨‍💻',
    totalViews: 223200,
    tags: ['CSS', 'Frontend', 'Lập trình'],
  },
  {
    id: 'col-3',
    title: 'Unlock Creativity',
    description: 'Mở khóa tư duy sáng tạo với Anh Khoa',
    thumbnail: MOCK_SHORTS[2].thumbnail,
    color: '#FF6B6B',
    icon: '🎨',
    videoIds: ['short-3', 'short-12'],
    author: 'Anh Khoa',
    authorAvatar: '🧑‍🎨',
    totalViews: 140700,
    tags: ['Sáng tạo', 'Design Thinking'],
  },
  {
    id: 'col-4',
    title: 'Chánh Niệm Mỗi Ngày',
    description: 'Thực hành mindfulness đơn giản cho người bận',
    thumbnail: MOCK_SHORTS[4].thumbnail,
    color: '#2ECC71',
    icon: '🧘',
    videoIds: ['short-5', 'short-8'],
    author: 'Yoga Mai',
    authorAvatar: '🧘‍♀️',
    totalViews: 365900,
    tags: ['Chánh niệm', 'Thư giãn', 'Sức khỏe'],
  },
  {
    id: 'col-5',
    title: 'Sound Like A Native',
    description: 'Nói tiếng Anh tự nhiên như người bản ngữ',
    thumbnail: MOCK_SHORTS[5].thumbnail,
    color: '#3498DB',
    icon: '🌍',
    videoIds: ['short-6'],
    author: 'Teacher Lan',
    authorAvatar: '👩‍🏫',
    totalViews: 156800,
    tags: ['Tiếng Anh', 'Từ vựng', 'Spoken English'],
  },
  {
    id: 'col-6',
    title: 'Communication Pro',
    description: 'Kỹ năng giao tiếp chuyên nghiệp, từ cơ bản đ��n nâng cao',
    thumbnail: MOCK_SHORTS[1].thumbnail,
    color: '#4ECDC4',
    icon: '💬',
    videoIds: ['short-2', 'short-10'],
    author: 'Linh Nguyễn',
    authorAvatar: '👩‍💼',
    totalViews: 143400,
    tags: ['Giao tiếp', 'Đàm phán', 'Leadership'],
  },
];

const TRENDING_SEARCHES = [
  { text: 'Pomodoro', emoji: '🍅', hot: true },
  { text: 'Flexbox CSS', emoji: '💻', hot: true },
  { text: 'Morning routine', emoji: '🌅', hot: false },
  { text: 'Hít thở 4-7-8', emoji: '🫁', hot: false },
  { text: 'Design Thinking', emoji: '🎨', hot: true },
  { text: 'Nói không', emoji: '🛡️', hot: false },
  { text: 'Eisenhower Matrix', emoji: '📋', hot: false },
  { text: 'Tiếng Anh native', emoji: '🌍', hot: true },
];

const POPULAR_TAGS = [
  { tag: 'Năng suất', color: '#FF6B35' },
  { tag: 'CSS', color: '#845EC2' },
  { tag: 'Giao tiếp', color: '#4ECDC4' },
  { tag: 'Chánh niệm', color: '#2ECC71' },
  { tag: 'Sáng tạo', color: '#FF6B6B' },
  { tag: 'Tiếng Anh', color: '#3498DB' },
  { tag: 'Thói quen', color: '#F39C12' },
  { tag: 'Leadership', color: '#E74C3C' },
];

/* ═══════════════════════════════════════════════════════════════
   SEARCH OVERLAY (TikTok-style full-screen search)
   ═══════════════════════════════════════════════════════════════ */
type SearchTab = 'all' | 'videos' | 'collections' | 'authors';

function SearchOverlay({
  open, onClose, onPlayVideo,
}: {
  open: boolean;
  onClose: () => void;
  onPlayVideo: (videoId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [searchTab, setSearchTab] = useState<SearchTab>('all');
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('shorts_search_history') || '[]'); }
    catch { return []; }
  });
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<VideoCollection | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setQuery('');
      setSelectedCollection(null);
      setShowFilters(false);
    }
  }, [open]);

  const addToHistory = useCallback((term: string) => {
    const t = term.trim();
    if (!t) return;
    setSearchHistory(prev => {
      const next = [t, ...prev.filter(h => h !== t)].slice(0, 12);
      localStorage.setItem('shorts_search_history', JSON.stringify(next));
      return next;
    });
  }, []);

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('shorts_search_history');
  };

  const handleSearch = (term: string) => {
    setQuery(term);
    addToHistory(term);
  };

  const q = query.toLowerCase().trim();

  const videoResults = useMemo(() => {
    if (!q) return [];
    let results = MOCK_SHORTS.filter(v =>
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.categoryName.toLowerCase().includes(q) ||
      v.author.toLowerCase().includes(q) ||
      v.skillTags.some(t => t.toLowerCase().includes(q)) ||
      v.keyPoints.some(kp => kp.toLowerCase().includes(q))
    );
    if (selectedDifficulty !== 'all') {
      results = results.filter(v => v.difficulty === selectedDifficulty);
    }
    return results;
  }, [q, selectedDifficulty]);

  const collectionResults = useMemo(() => {
    if (!q) return [];
    return MOCK_COLLECTIONS.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q) ||
      c.tags.some(t => t.toLowerCase().includes(q))
    );
  }, [q]);

  const authorResults = useMemo(() => {
    if (!q) return [];
    const authorMap = new Map<string, { name: string; avatar: string; title: string; videoCount: number; totalViews: number; categories: string[] }>();
    MOCK_SHORTS.forEach(v => {
      if (v.author.toLowerCase().includes(q) || v.authorTitle.toLowerCase().includes(q)) {
        const existing = authorMap.get(v.author);
        if (existing) {
          existing.videoCount++;
          existing.totalViews += v.views;
          if (!existing.categories.includes(v.categoryName)) existing.categories.push(v.categoryName);
        } else {
          authorMap.set(v.author, { name: v.author, avatar: v.authorAvatar, title: v.authorTitle, videoCount: 1, totalViews: v.views, categories: [v.categoryName] });
        }
      }
    });
    return Array.from(authorMap.values());
  }, [q]);

  const totalResults = videoResults.length + collectionResults.length + authorResults.length;

  const tabs: { id: SearchTab; label: string; count: number }[] = [
    { id: 'all', label: 'Tất cả', count: totalResults },
    { id: 'videos', label: 'Video', count: videoResults.length },
    { id: 'collections', label: 'Bộ sưu tập', count: collectionResults.length },
    { id: 'authors', label: 'Giảng viên', count: authorResults.length },
  ];

  const showVideos = searchTab === 'all' || searchTab === 'videos';
  const showCollections = searchTab === 'all' || searchTab === 'collections';
  const showAuthors = searchTab === 'all' || searchTab === 'authors';

  /* ── Collection detail sub-view ── */
  if (selectedCollection) {
    const colVideos = MOCK_SHORTS.filter(v => selectedCollection.videoIds.includes(v.id));
    return (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-white"
      >
        {/* Collection header */}
        <div className="relative w-full" style={{ height: 220 }}>
          <img src={selectedCollection.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white" />
          <div className="relative z-10 flex items-center gap-3 px-4 pt-4">
            <button onClick={() => setSelectedCollection(null)} className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <ArrowLeft size={16} className="text-white" />
            </button>
            <span className="text-white/80 text-sm">Bộ sưu tập</span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{selectedCollection.icon}</span>
              <h2 className="text-white text-xl" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{selectedCollection.title}</h2>
            </div>
            <p className="text-white/50 text-xs mb-2">{selectedCollection.description}</p>
            <div className="flex items-center gap-3 text-[11px] text-white/40">
              <span className="flex items-center gap-1"><span>{selectedCollection.authorAvatar}</span> {selectedCollection.author}</span>
              <span className="flex items-center gap-1"><Eye size={10} /> {formatCount(selectedCollection.totalViews)}</span>
              <span className="flex items-center gap-1"><PlayCircle size={10} /> {colVideos.length} video</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 px-4 py-3 overflow-x-auto scrollbar-hide">
          {selectedCollection.tags.map(tag => (
            <span key={tag} className="flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] border" style={{ borderColor: `${selectedCollection.color}30`, color: selectedCollection.color, background: `${selectedCollection.color}10` }}>
              #{tag}
            </span>
          ))}
        </div>

        {/* Video list */}
        <div className="flex-1 overflow-y-auto px-4 pb-20">
          <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-3">Danh sách video</p>
          {colVideos.map((v, i) => {
            const d = DIFF_CONFIG[v.difficulty];
            return (
              <button
                key={v.id}
                onClick={() => { onPlayVideo(v.id); onClose(); }}
                className="w-full flex items-center gap-3 py-3 border-b border-gray-100 text-left active:bg-gray-50 transition-colors"
              >
                <div className="relative flex-shrink-0 w-20 h-14 rounded-xl overflow-hidden">
                  <img src={v.thumbnail} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <PlayCircle size={18} className="text-white/80" />
                  </div>
                  <span className="absolute bottom-0.5 right-0.5 text-[9px] text-white bg-black/70 rounded px-1">{formatTime(v.durationSec)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[10px] text-gray-400">#{i + 1}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: d.bg, color: d.color }}>{d.icon} {d.label}</span>
                  </div>
                  <p className="text-gray-900 text-sm truncate">{v.title}</p>
                  <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-400">
                    <span>{v.authorAvatar} {v.author}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5"><Eye size={8} /> {formatCount(v.views)}</span>
                  </div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-1 text-amber-400 text-[10px]">
                  <Zap size={10} /> +{v.xp}
                </div>
              </button>
            );
          })}

          {/* Play all */}
          <button
            onClick={() => { if (colVideos[0]) { onPlayVideo(colVideos[0].id); onClose(); } }}
            className="w-full mt-4 py-3 rounded-2xl text-white text-sm flex items-center justify-center gap-2"
            style={{ background: `linear-gradient(135deg, ${selectedCollection.color}, ${selectedCollection.color}cc)`, boxShadow: `0 4px 20px ${selectedCollection.color}40` }}
          >
            <PlayCircle size={16} /> Phát tất cả
          </button>
        </div>
      </motion.div>
    );
  }

  /* ── Main search view ── */
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-white"
    >
      {/* Search header */}
      <div className="px-4 pt-4 pb-2 safe-top">
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
            <ArrowLeft size={16} className="text-gray-600" />
          </button>
          <div className="flex-1 relative">
            <div className="flex items-center bg-gray-100 rounded-2xl border border-gray-200 px-3 py-2.5">
              <Search size={16} className="text-gray-400 mr-2 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && query.trim()) addToHistory(query.trim()); }}
                placeholder="Tìm video, bộ sưu tập, giảng viên..."
                className="flex-1 bg-transparent text-gray-900 text-sm outline-none placeholder:text-gray-400"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              />
              {query && (
                <button onClick={() => setQuery('')} className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center ml-1">
                  <X size={10} className="text-gray-500" />
                </button>
              )}
            </div>
          </div>
          {q && (
            <button onClick={() => setShowFilters(f => !f)} className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${showFilters ? 'bg-[#0066b3] text-white' : 'bg-gray-100 text-gray-500'}`}>
              <Filter size={14} />
            </button>
          )}
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && q && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="flex gap-1.5 pt-2.5 pb-1 overflow-x-auto scrollbar-hide">
                {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(d => {
                  const cfg = d === 'all' ? { label: 'Tất cả', color: '#fff', bg: 'transparent', icon: '📚' } : DIFF_CONFIG[d];
                  return (
                    <button
                      key={d}
                      onClick={() => setSelectedDifficulty(d)}
                      className={`flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] transition-all ${selectedDifficulty === d ? 'bg-[#0066b3] text-white' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}
                    >
                      <span className="text-[12px]">{cfg.icon}</span> {cfg.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search result tabs */}
        {q && totalResults > 0 && (
          <div className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSearchTab(tab.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] transition-all ${searchTab === tab.id ? 'bg-gray-900 text-white' : 'text-gray-400'}`}
              >
                {tab.label} {tab.count > 0 && <span className="ml-0.5 text-[10px] opacity-60">({tab.count})</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto pb-24" style={{ height: 'calc(100% - 120px)' }}>
        {/* ── No query: show discovery ── */}
        {!q && (
          <div className="px-4">
            {/* Search history */}
            {searchHistory.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <History size={13} className="text-gray-400" />
                    <span className="text-gray-500 text-[11px]">Tìm kiếm gần đây</span>
                  </div>
                  <button onClick={clearHistory} className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors">Xóa tất cả</button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {searchHistory.map((h, i) => (
                    <button
                      key={`${h}-${i}`}
                      onClick={() => handleSearch(h)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-gray-500 text-[11px] active:bg-gray-100 transition-colors"
                    >
                      <History size={10} className="text-gray-300" />
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending searches */}
            <div className="mb-5">
              <div className="flex items-center gap-1.5 mb-2.5">
                <TrendingUp size={13} className="text-amber-500" />
                <span className="text-gray-500 text-[11px]">Xu hướng tìm kiếm</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {TRENDING_SEARCHES.map((ts, i) => (
                  <button
                    key={ts.text}
                    onClick={() => handleSearch(ts.text)}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-left active:bg-gray-100 transition-colors"
                  >
                    <span className={`text-[11px] w-4 text-center ${i < 3 ? 'text-amber-500' : 'text-gray-300'}`}>{i + 1}</span>
                    <span className="text-[13px]">{ts.emoji}</span>
                    <span className="text-gray-700 text-[12px] flex-1 truncate">{ts.text}</span>
                    {ts.hot && <Flame size={10} className="text-red-400 flex-shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular tags */}
            <div className="mb-5">
              <div className="flex items-center gap-1.5 mb-2.5">
                <Hash size={13} className="text-gray-400" />
                <span className="text-gray-500 text-[11px]">Chủ đề phổ biến</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_TAGS.map(pt => (
                  <button
                    key={pt.tag}
                    onClick={() => handleSearch(pt.tag)}
                    className="px-3 py-1.5 rounded-full text-[11px] border active:scale-95 transition-transform"
                    style={{ borderColor: `${pt.color}25`, color: pt.color, background: `${pt.color}08` }}
                  >
                    #{pt.tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Browse collections */}
            <div className="mb-5">
              <div className="flex items-center gap-1.5 mb-2.5">
                <Layers size={13} className="text-gray-400" />
                <span className="text-gray-500 text-[11px]">Bộ sưu tập nổi bật</span>
              </div>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
                {MOCK_COLLECTIONS.map(col => (
                  <button
                    key={col.id}
                    onClick={() => setSelectedCollection(col)}
                    className="flex-shrink-0 w-40 rounded-2xl overflow-hidden border border-gray-200 active:scale-[0.97] transition-transform text-left bg-white shadow-sm"
                  >
                    <div className="relative w-full h-24">
                      <img src={col.thumbnail} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${col.color}50, transparent)` }} />
                      <div className="absolute top-2 left-2 w-7 h-7 rounded-lg flex items-center justify-center text-sm" style={{ background: `${col.color}30`, backdropFilter: 'blur(8px)' }}>
                        {col.icon}
                      </div>
                      <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 bg-black/60 rounded-full px-1.5 py-0.5 text-[9px] text-white/60">
                        <PlayCircle size={8} /> {col.videoIds.length}
                      </div>
                    </div>
                    <div className="p-2.5">
                      <p className="text-gray-900 text-[12px] truncate mb-0.5">{col.title}</p>
                      <p className="text-gray-400 text-[10px] truncate">{col.author}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Has query: show results ── */}
        {q && totalResults === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-8">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-gray-600 text-sm mb-1">Không tìm thấy kết quả</p>
            <p className="text-gray-400 text-[11px] text-center">Thử từ khóa khác hoặc xem các bộ sưu tập bên dưới</p>
            <div className="flex flex-wrap gap-1.5 mt-4 justify-center">
              {TRENDING_SEARCHES.slice(0, 4).map(ts => (
                <button key={ts.text} onClick={() => handleSearch(ts.text)} className="px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-gray-500 text-[11px]">
                  {ts.emoji} {ts.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {q && totalResults > 0 && (
          <div className="px-4">
            {/* Video results */}
            {showVideos && videoResults.length > 0 && (
              <div className="mb-5">
                {searchTab === 'all' && (
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-[11px] flex items-center gap-1"><PlayCircle size={11} /> Video ({videoResults.length})</span>
                    {videoResults.length > 4 && searchTab === 'all' && (
                      <button onClick={() => setSearchTab('videos')} className="text-[10px] text-sky-400">Xem tất cả →</button>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  {(searchTab === 'all' ? videoResults.slice(0, 4) : videoResults).map(v => {
                    const d = DIFF_CONFIG[v.difficulty];
                    return (
                      <button
                        key={v.id}
                        onClick={() => { onPlayVideo(v.id); onClose(); }}
                        className="rounded-2xl overflow-hidden border border-gray-200 text-left active:scale-[0.97] transition-transform bg-white shadow-sm"
                      >
                        <div className="relative w-full aspect-[9/12]">
                          <img src={v.thumbnail} alt="" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          {/* Difficulty badge */}
                          <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full text-[8px]" style={{ background: d.bg, color: d.color }}>
                            {d.icon} {d.label}
                          </div>
                          {/* Duration */}
                          <span className="absolute top-1.5 right-1.5 text-[9px] text-white bg-black/60 rounded px-1 py-0.5">{formatTime(v.durationSec)}</span>
                          {/* XP badge */}
                          <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 bg-amber-500/20 rounded-full px-1.5 py-0.5 text-[9px] text-amber-300 border border-amber-500/20">
                            <Zap size={8} /> +{v.xp}
                          </div>
                          {/* Title & meta */}
                          <div className="absolute bottom-1.5 left-1.5 right-12">
                            <p className="text-white text-[11px] line-clamp-2 mb-0.5">{v.title}</p>
                            <div className="flex items-center gap-1 text-[9px] text-white/40">
                              <span>{v.authorAvatar}</span>
                              <span className="truncate">{v.author}</span>
                            </div>
                          </div>
                        </div>
                        {/* Stats bar */}
                        <div className="flex items-center justify-between px-2.5 py-2 bg-gray-50">
                          <span className="flex items-center gap-0.5 text-[9px] text-gray-400"><Eye size={8} /> {formatCount(v.views)}</span>
                          <span className="flex items-center gap-0.5 text-[9px] text-gray-400"><Heart size={8} /> {formatCount(v.likes)}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Collection results */}
            {showCollections && collectionResults.length > 0 && (
              <div className="mb-5">
                {searchTab === 'all' && (
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-[11px] flex items-center gap-1"><Layers size={11} /> Bộ sưu tập ({collectionResults.length})</span>
                    {collectionResults.length > 2 && (
                      <button onClick={() => setSearchTab('collections')} className="text-[10px] text-sky-400">Xem tất cả →</button>
                    )}
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  {(searchTab === 'all' ? collectionResults.slice(0, 2) : collectionResults).map(col => (
                    <button
                      key={col.id}
                      onClick={() => setSelectedCollection(col)}
                      className="flex items-center gap-3 p-3 rounded-2xl border border-gray-200 bg-white text-left active:bg-gray-50 transition-colors"
                    >
                      <div className="relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden">
                        <img src={col.thumbnail} alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center" style={{ background: `${col.color}40` }}>
                          <span className="text-xl">{col.icon}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 text-sm truncate mb-0.5">{col.title}</p>
                        <p className="text-gray-400 text-[11px] truncate mb-1">{col.description}</p>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400">
                          <span className="flex items-center gap-0.5"><PlayCircle size={9} /> {col.videoIds.length} video</span>
                          <span className="flex items-center gap-0.5"><Eye size={9} /> {formatCount(col.totalViews)}</span>
                          <span className="flex items-center gap-0.5"><span className="text-[10px]">{col.authorAvatar}</span> {col.author}</span>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Author results */}
            {showAuthors && authorResults.length > 0 && (
              <div className="mb-5">
                {searchTab === 'all' && (
                  <span className="text-gray-500 text-[11px] flex items-center gap-1 mb-2"><Users size={11} /> Giảng viên ({authorResults.length})</span>
                )}
                <div className="flex flex-col gap-2">
                  {authorResults.map(a => (
                    <button
                      key={a.name}
                      onClick={() => handleSearch(a.name)}
                      className="flex items-center gap-3 p-3 rounded-2xl border border-gray-200 bg-white text-left active:bg-gray-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">
                        {a.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 text-sm truncate">{a.name}</p>
                        <p className="text-gray-400 text-[11px] truncate mb-1">{a.title}</p>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400">
                          <span className="flex items-center gap-0.5"><PlayCircle size={9} /> {a.videoCount} video</span>
                          <span className="flex items-center gap-0.5"><Eye size={9} /> {formatCount(a.totalViews)}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 max-w-[80px] flex-shrink-0">
                        {a.categories.slice(0, 2).map(c => (
                          <span key={c} className="text-[8px] text-gray-400 bg-gray-100 rounded-full px-1.5 py-0.5 truncate">{c}</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SPEED CONTROL PILL
   ═══════════════════════════════════════════════════════════════ */
function SpeedControlPill({ speed, onChangeSpeed }: { speed: number; onChangeSpeed: (s: number) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onClick={e => e.stopPropagation()}>
      <button
        onClick={() => setOpen(o => !o)}
        className={`h-7 rounded-full backdrop-blur-sm flex items-center gap-1 px-2 text-[11px] transition-all ${speed !== 1 ? 'bg-amber-500/25 text-amber-300 border border-amber-500/30' : 'bg-black/40 text-white/60 border border-transparent'}`}
      >
        {speed}x
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -5 }}
            className="absolute top-9 right-0 bg-white/95 backdrop-blur-xl rounded-2xl border border-gray-200 p-1.5 z-50 min-w-[80px] shadow-xl"
          >
            {PLAYBACK_SPEEDS.map(s => (
              <button
                key={s}
                onClick={() => { onChangeSpeed(s); setOpen(false); }}
                className={`w-full text-center py-1.5 px-3 rounded-xl text-[11px] transition-all ${s === speed ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-800'}`}
              >
                {s}x
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════���═══════════════
   LEARNING REACTIONS PICKER (replaces simple like)
   ═══════════════════════════════════════════════════════════════ */
function LearningReactionsPicker({
  activeReaction, onReact, likeCount,
}: {
  activeReaction: string | null;
  onReact: (id: string) => void;
  likeCount: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative flex flex-col items-center z-30" onClick={e => e.stopPropagation()}>
      <button
        onPointerDown={() => { if (!expanded) setExpanded(true); }}
        onClick={() => { if (!expanded) onReact('fire'); }}
        className="flex flex-col items-center gap-0.5"
      >
        {activeReaction ? (
          <span className="text-2xl">{LEARNING_REACTIONS.find(r => r.id === activeReaction)?.emoji || '💡'}</span>
        ) : (
          <Heart size={24} className="text-white" strokeWidth={2} />
        )}
        <span className="text-[10px] text-white/70">{formatCount(likeCount)}</span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.7, x: 10 }}
            className="absolute right-10 top-[-8px] bg-white/95 backdrop-blur-xl rounded-2xl border border-gray-200 p-1.5 flex gap-0.5 z-50 shadow-xl"
            onPointerLeave={() => setExpanded(false)}
          >
            {LEARNING_REACTIONS.map(r => (
              <button
                key={r.id}
                onClick={() => { onReact(r.id); setExpanded(false); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all ${activeReaction === r.id ? 'bg-gray-100 scale-110' : 'hover:bg-gray-50'}`}
              >
                <span className="text-xl">{r.emoji}</span>
                <span className="text-[8px] text-gray-500 whitespace-nowrap">{r.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SMART NOTE TYPE & HELPERS
   ═══════════════════════════════════════════════════════════════ */
interface SmartNote {
  id: string;
  time: number;
  text: string;
  createdAt: number;
  tag?: string;
  pinned?: boolean;
  color?: string;
}

const NOTE_TAGS = [
  { id: 'key', emoji: '🔑', label: 'Điểm chính', color: '#f59e0b', bg: '#fef3c7' },
  { id: 'question', emoji: '❓', label: 'Thắc mắc', color: '#8b5cf6', bg: '#ede9fe' },
  { id: 'idea', emoji: '💡', label: 'Ý tưởng', color: '#10b981', bg: '#d1fae5' },
  { id: 'action', emoji: '🚀', label: 'Hành động', color: '#f43f5e', bg: '#ffe4e6' },
  { id: 'review', emoji: '🔄', label: 'Cần ôn', color: '#0ea5e9', bg: '#e0f2fe' },
  { id: 'summary', emoji: '📋', label: 'Tóm tắt', color: '#6366f1', bg: '#e0e7ff' },
];

const QUICK_TEMPLATES = [
  { emoji: '🔑', text: 'Điểm quan trọng: ', tag: 'key' },
  { emoji: '❓', text: 'Thắc mắc: ', tag: 'question' },
  { emoji: '💡', text: '', tag: 'idea' },
  { emoji: '🚀', text: 'Cần thực hành: ', tag: 'action' },
];

function autoDetectTag(text: string): string | undefined {
  const lower = text.toLowerCase();
  if (/\?|tại sao|vì sao|thế nào|làm sao|how|why|what/.test(lower)) return 'question';
  if (/cần làm|thử|áp dụng|practice|hành động|todo|to do/.test(lower)) return 'action';
  if (/ý tưởng|idea|nếu|what if|thử nghĩ/.test(lower)) return 'idea';
  if (/quan trọng|nhớ|key|chính|cốt lõi|highlight/.test(lower)) return 'key';
  if (/ôn|review|quên|nhắc|lặp lại|repeat/.test(lower)) return 'review';
  if (/tóm tắt|summary|kết luận|tổng kết/.test(lower)) return 'summary';
  return undefined;
}

function getNotesFromStorage(videoId: string): SmartNote[] {
  try {
    const raw = localStorage.getItem(`shorts-notes-${videoId}`);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveNotesToStorage(videoId: string, notes: SmartNote[]) {
  try {
    localStorage.setItem(`shorts-notes-${videoId}`, JSON.stringify(notes));
  } catch { /* quota exceeded */ }
}

/* ═══════════════════════════════════════════════════════════════
   MINI TIMELINE — note markers on video progress
   ═══════════════════════════════════════════════════════════════ */
function NoteTimeline({ notes, currentTime, videoDuration, categoryColor, onSeekTo }: {
  notes: SmartNote[];
  currentTime: number;
  videoDuration: number;
  categoryColor: string;
  onSeekTo: (time: number) => void;
}) {
  const progress = (currentTime / videoDuration) * 100;
  return (
    <div className="px-4 pb-2">
      <div className="relative h-6 flex items-center">
        <div className="w-full h-1.5 bg-gray-100 rounded-full relative overflow-visible">
          <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${categoryColor}, ${categoryColor}aa)` }} />
          {notes.map(n => {
            const pos = (n.time / videoDuration) * 100;
            const tagInfo = NOTE_TAGS.find(t => t.id === n.tag);
            return (
              <button key={n.id} onClick={() => onSeekTo(n.time)} className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 group/marker z-10" style={{ left: `${pos}%` }} title={`${formatTime(n.time)} — ${n.text.slice(0, 30)}`}>
                <div className="w-3 h-3 rounded-full border-2 border-white shadow-sm transition-transform group-hover/marker:scale-150" style={{ background: tagInfo?.color || categoryColor }} />
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden group-hover/marker:block pointer-events-none z-20">
                  <div className="bg-gray-900 text-white text-[9px] px-2 py-1 rounded-lg whitespace-nowrap shadow-lg max-w-[160px] truncate">
                    {n.pinned && '📌 '}{tagInfo?.emoji} {n.text.slice(0, 40)}{n.text.length > 40 ? '...' : ''}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="absolute left-0 -bottom-0.5 text-[8px] text-gray-300 tabular-nums">{formatTime(0)}</div>
        <div className="absolute right-0 -bottom-0.5 text-[8px] text-gray-300 tabular-nums">{formatTime(videoDuration)}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   NOTE CARD — individual note with rich interactions
   ═══════════════════════════════════════════════════════════════ */
function NoteCard({ note, categoryColor, onSeekTo, onEdit, onDelete, onTogglePin, onToggleTag, isEditing, editText, setEditText, onSaveEdit, onCancelEdit, editInputRef }: {
  note: SmartNote; categoryColor: string; onSeekTo: (time: number) => void;
  onEdit: () => void; onDelete: () => void; onTogglePin: () => void; onToggleTag: (tagId: string) => void;
  isEditing: boolean; editText: string; setEditText: (t: string) => void; onSaveEdit: () => void; onCancelEdit: () => void;
  editInputRef: React.RefObject<HTMLTextAreaElement | null>;
}) {
  const [showActions, setShowActions] = useState(false);
  const tagInfo = NOTE_TAGS.find(t => t.id === note.tag);
  const accentColor = tagInfo?.color || categoryColor;
  return (
    <motion.div layout initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, x: -80, scale: 0.95 }} className="group relative">
      <div className={`relative rounded-2xl transition-all overflow-hidden ${note.pinned ? 'ring-1 ring-amber-200 shadow-sm' : ''}`} style={{ background: tagInfo ? `${tagInfo.bg}80` : '#f9fafb' }}>
        <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl" style={{ background: accentColor }} />
        {isEditing ? (
          <div className="p-3 pl-4">
            <textarea ref={editInputRef as React.RefObject<HTMLTextAreaElement>} value={editText} onChange={e => setEditText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSaveEdit(); } if (e.key === 'Escape') onCancelEdit(); }} className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-gray-900 placeholder:text-gray-400 outline-none border border-gray-200 focus:border-blue-300 resize-none" rows={3} maxLength={500} />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[9px] text-gray-300">{editText.length}/500</span>
              <div className="flex gap-1.5">
                <button onClick={onCancelEdit} className="px-3 py-1.5 rounded-lg text-[11px] text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors">Hủy</button>
                <button onClick={onSaveEdit} className="px-3 py-1.5 rounded-lg text-[11px] text-white transition-colors" style={{ background: categoryColor }}>Lưu</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-3 pl-4">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                {note.pinned && (<span className="text-[9px] text-amber-500 flex items-center gap-0.5"><Pin size={8} className="fill-amber-400" /> Ghim</span>)}
                <button onClick={() => onSeekTo(note.time)} className="flex items-center gap-1 hover:bg-white/60 rounded-md px-1.5 py-0.5 transition-colors group/ts" title="Nhảy đến thời điểm này">
                  <Play size={7} className="text-gray-400 group-hover/ts:text-gray-600 fill-gray-400 group-hover/ts:fill-gray-600" />
                  <span className="text-[10px] text-gray-400 group-hover/ts:text-gray-600 tabular-nums">{formatTime(note.time)}</span>
                </button>
                {tagInfo && (<span className="text-[9px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: `${tagInfo.color}15`, color: tagInfo.color }}>{tagInfo.emoji} {tagInfo.label}</span>)}
              </div>
              <button onClick={() => setShowActions(s => !s)} className="w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><MoreHorizontal size={12} className="text-gray-400" /></button>
            </div>
            <p className="text-gray-800 text-[13px] leading-relaxed pl-0.5">{note.text}</p>
            <div className="flex items-center gap-1 mt-1.5 pl-0.5">
              <Clock size={8} className="text-gray-300" />
              <span className="text-[9px] text-gray-300">{new Date(note.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="hidden group-hover:flex items-center gap-1 mt-2 pt-2 border-t border-gray-200/50">
              {NOTE_TAGS.map(t => (
                <button key={t.id} onClick={() => onToggleTag(t.id)} className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all ${note.tag === t.id ? 'scale-110 ring-1' : 'bg-white/80 hover:bg-white hover:scale-105'}`} style={note.tag === t.id ? { background: `${t.color}20`, ringColor: t.color } : undefined} title={t.label}>{t.emoji}</button>
              ))}
            </div>
          </div>
        )}
      </div>
      <AnimatePresence>
        {showActions && !isEditing && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -4 }} className="absolute top-1 right-8 z-20 bg-white rounded-xl border border-gray-200 shadow-xl p-1 flex gap-0.5">
            <button onClick={() => { onTogglePin(); setShowActions(false); }} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" title={note.pinned ? 'Bỏ ghim' : 'Ghim'}><Pin size={11} className={note.pinned ? 'text-amber-500 fill-amber-400' : 'text-gray-400'} /></button>
            <button onClick={() => { onEdit(); setShowActions(false); }} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" title="Sửa"><Pencil size={11} className="text-gray-400" /></button>
            <button onClick={() => { try { const ta = document.createElement('textarea'); ta.value = note.text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); } catch {} toast.success('Đã copy!', { duration: 1000 }); setShowActions(false); }} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" title="Copy"><Copy size={11} className="text-gray-400" /></button>
            <button onClick={() => { onDelete(); setShowActions(false); }} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors" title="Xóa"><Trash2 size={11} className="text-red-400" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SMART NOTEPAD OVERLAY — Complete Redesign
   ═══════════════════════════════════════════════════════════════��════════════════════════════════════════════════════════ */
function NotepadOverlay({
  notes, onUpdateNotes, onClose, onSeekTo, videoTitle, categoryColor, currentTime, videoDuration, videoId,
}: {
  notes: SmartNote[];
  onUpdateNotes: (notes: SmartNote[]) => void;
  onClose: () => void;
  onSeekTo: (time: number) => void;
  videoTitle: string;
  categoryColor: string;
  currentTime: number;
  videoDuration: number;
  videoId: string;
}) {
  const [noteText, setNoteText] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | undefined>(undefined);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'timeline'>('list');
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const editInputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 300); }, []);
  useEffect(() => { if (editingId) editInputRef.current?.focus(); }, [editingId]);

  const processedNotes = useMemo(() => {
    let filtered = notes;
    if (filterTag) filtered = filtered.filter(n => n.tag === filterTag);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(n => n.text.toLowerCase().includes(q));
    }
    const pinned = filtered.filter(n => n.pinned).sort((a, b) => a.time - b.time);
    const unpinned = filtered.filter(n => !n.pinned).sort((a, b) => a.time - b.time);
    return [...pinned, ...unpinned];
  }, [notes, filterTag, searchQuery]);

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    notes.forEach(n => { if (n.tag) counts[n.tag] = (counts[n.tag] || 0) + 1; });
    return counts;
  }, [notes]);

  const getTagInfo = (tagId?: string) => tagId ? NOTE_TAGS.find(t => t.id === tagId) : null;

  const handleSave = () => {
    if (!noteText.trim()) return;
    const detectedTag = selectedTag || autoDetectTag(noteText.trim());
    const newNote: SmartNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      time: currentTime,
      text: noteText.trim(),
      createdAt: Date.now(),
      tag: detectedTag,
      pinned: false,
    };
    const updated = [...notes, newNote];
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
    setNoteText('');
    setSelectedTag(undefined);
    setShowTemplates(false);
    toast.success('Ghi chú đã lưu!', { icon: '📝', duration: 1500 });
    setTimeout(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }), 100);
  };

  const handleQuickMark = () => {
    const newNote: SmartNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      time: currentTime,
      text: `Đánh dấu tại ${formatTime(currentTime)}`,
      createdAt: Date.now(),
      tag: 'key',
      pinned: true,
    };
    const updated = [...notes, newNote];
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
    toast.success('Đã đánh dấu!', { icon: '⚡', duration: 1200 });
  };

  const handleUseTemplate = (tpl: typeof QUICK_TEMPLATES[0]) => {
    setNoteText(tpl.text);
    setSelectedTag(tpl.tag);
    setShowTemplates(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleDelete = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
    toast.success('Đã xóa ghi chú', { icon: '🗑️', duration: 1200 });
  };

  const handleStartEdit = (note: SmartNote) => {
    setEditingId(note.id);
    setEditText(note.text);
  };

  const handleSaveEdit = () => {
    if (!editText.trim() || !editingId) return;
    const detectedTag = autoDetectTag(editText.trim());
    const updated = notes.map(n => n.id === editingId ? { ...n, text: editText.trim(), tag: detectedTag || n.tag } : n);
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
    setEditingId(null);
    setEditText('');
    toast.success('Đã cập nhật!', { icon: '✏️', duration: 1200 });
  };

  const handleTogglePin = (noteId: string) => {
    const updated = notes.map(n => n.id === noteId ? { ...n, pinned: !n.pinned } : n);
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
  };

  const handleToggleTag = (noteId: string, tagId: string) => {
    const updated = notes.map(n => n.id === noteId ? { ...n, tag: n.tag === tagId ? undefined : tagId } : n);
    onUpdateNotes(updated);
    saveNotesToStorage(videoId, updated);
  };

  const handleExport = (format: 'text' | 'markdown') => {
    if (notes.length === 0) return;
    const sorted = [...notes].sort((a, b) => a.time - b.time);
    let output: string;
    if (format === 'markdown') {
      output = `# 📝 ${videoTitle}\n\n`;
      const pinned = sorted.filter(n => n.pinned);
      const rest = sorted.filter(n => !n.pinned);
      if (pinned.length) {
        output += `## 📌 Ghim\n\n`;
        pinned.forEach(n => {
          const tag = n.tag ? NOTE_TAGS.find(t => t.id === n.tag) : null;
          output += `- **[${formatTime(n.time)}]** ${tag ? tag.emoji + ' ' : ''}${n.text}\n`;
        });
        output += '\n';
      }
      output += `## Ghi chú\n\n`;
      rest.forEach(n => {
        const tag = n.tag ? NOTE_TAGS.find(t => t.id === n.tag) : null;
        output += `- **[${formatTime(n.time)}]** ${tag ? tag.emoji + ' ' : ''}${n.text}\n`;
      });
    } else {
      const header = `📝 Ghi chú: ${videoTitle}\n${'─'.repeat(40)}`;
      const body = sorted.map(n => {
        const tagInfo = n.tag ? NOTE_TAGS.find(t => t.id === n.tag) : null;
        return `${n.pinned ? '📌 ' : ''}[${formatTime(n.time)}] ${tagInfo ? tagInfo.emoji + ' ' : ''}${n.text}`;
      }).join('\n');
      output = `${header}\n${body}\n${'─'.repeat(40)}`;
    }
    try { const ta = document.createElement('textarea'); ta.value = output; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); } catch {}
    toast.success(format === 'markdown' ? 'Đã copy Markdown!' : 'Đã copy text!', { icon: '📋', duration: 1500 });
    setShowExportMenu(false);
  };

  const handleClearAll = () => {
    if (notes.length === 0) return;
    onUpdateNotes([]);
    saveNotesToStorage(videoId, []);
    toast.success('Đã xóa tất cả ghi chú', { icon: '🗑️', duration: 1500 });
    setShowExportMenu(false);
  };

  const pinnedCount = notes.filter(n => n.pinned).length;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute bottom-0 left-0 right-0 z-[60] bg-white rounded-t-3xl flex flex-col shadow-2xl"
      style={{ maxHeight: '78%', touchAction: 'none' }}
      onClick={e => e.stopPropagation()}
      onTouchStart={e => e.stopPropagation()}
      onTouchMove={e => e.stopPropagation()}
      onTouchEnd={e => e.stopPropagation()}
      onPointerDown={e => e.stopPropagation()}
      onWheel={e => e.stopPropagation()}
    >
      {/* ── Drag handle ── */}
      <div className="flex justify-center pt-2.5 pb-1">
        <div className="w-9 h-1 rounded-full bg-gray-200" />
      </div>

      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 pb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${categoryColor}15, ${categoryColor}08)` }}>
            <StickyNote size={16} style={{ color: categoryColor }} />
          </div>
          <div>
            <h4 className="text-gray-900 text-sm flex items-center gap-2">
              Ghi chú
              {notes.length > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full text-gray-500" style={{ background: `${categoryColor}10` }}>{notes.length}</span>
              )}
              {pinnedCount > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-500 flex items-center gap-0.5">
                  <Pin size={7} className="fill-amber-400" /> {pinnedCount}
                </span>
              )}
            </h4>
            <p className="text-gray-400 text-[10px] line-clamp-1 max-w-[180px]">{videoTitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowSearch(s => !s)} className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${showSearch ? 'bg-gray-200' : 'bg-gray-50 hover:bg-gray-100'}`}>
            <Search size={12} className="text-gray-400" />
          </button>
          {notes.length > 0 && (
            <button onClick={() => setViewMode(v => v === 'list' ? 'timeline' : 'list')} className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${viewMode === 'timeline' ? 'bg-gray-200' : 'bg-gray-50 hover:bg-gray-100'}`} title={viewMode === 'list' ? 'Xem timeline' : 'Xem danh sách'}>
              <Clock size={12} className="text-gray-400" />
            </button>
          )}
          <div className="relative">
            <button onClick={() => setShowExportMenu(s => !s)} className="w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
              <MoreHorizontal size={12} className="text-gray-400" />
            </button>
            <AnimatePresence>
              {showExportMenu && (
                <motion.div initial={{ opacity: 0, scale: 0.9, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -4 }} className="absolute top-8 right-0 bg-white rounded-xl border border-gray-200 shadow-xl p-1 z-30 min-w-[150px]">
                  <button onClick={() => handleExport('text')} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"><Copy size={12} className="text-gray-400" /> Copy Text</button>
                  <button onClick={() => handleExport('markdown')} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"><FileText size={12} className="text-gray-400" /> Copy Markdown</button>
                  <div className="border-t border-gray-100 my-0.5" />
                  <button onClick={handleClearAll} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-red-500 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={12} /> Xóa tất cả</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
            <X size={14} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* ── Search bar ── */}
      <AnimatePresence>
        {showSearch && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-4 pb-2">
              <div className="relative">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Tìm trong ghi chú..." className="w-full bg-gray-50 rounded-xl pl-8 pr-8 py-2 text-xs text-gray-900 placeholder:text-gray-300 outline-none border border-gray-100 focus:border-gray-300" />
                {searchQuery && (<button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2"><X size={12} className="text-gray-300" /></button>)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mini Timeline ── */}
      {notes.length > 0 && viewMode === 'timeline' && (
        <NoteTimeline notes={notes} currentTime={currentTime} videoDuration={videoDuration} categoryColor={categoryColor} onSeekTo={onSeekTo} />
      )}

      {/* ── Tag filter chips ── */}
      {notes.length > 0 && Object.keys(tagCounts).length > 0 && (
        <div className="flex gap-1.5 px-4 pb-2 overflow-x-auto no-scrollbar" style={{ touchAction: 'pan-x' }}>
          <button onClick={() => setFilterTag(null)} className={`text-[10px] px-2.5 py-1 rounded-full flex-shrink-0 transition-all ${!filterTag ? 'text-white shadow-sm' : 'bg-gray-50 text-gray-400 border border-gray-100'}`} style={!filterTag ? { background: categoryColor } : undefined}>
            Tất cả ({notes.length})
          </button>
          {NOTE_TAGS.filter(t => tagCounts[t.id]).map(t => (
            <button key={t.id} onClick={() => setFilterTag(prev => prev === t.id ? null : t.id)} className={`text-[10px] px-2.5 py-1 rounded-full flex-shrink-0 transition-all flex items-center gap-1 ${filterTag === t.id ? 'shadow-sm' : 'border border-gray-100'}`} style={filterTag === t.id ? { background: `${t.color}18`, color: t.color, borderColor: `${t.color}30` } : { background: '#fafafa', color: '#9ca3af' }}>
              {t.emoji} {t.label} <span style={{ opacity: 0.6 }}>{tagCounts[t.id]}</span>
            </button>
          ))}
        </div>
      )}

      <div className="border-b border-gray-100" />

      {/* ── Notes list ── */}
      <div ref={listRef} className="flex-1 overflow-y-auto min-h-0 overscroll-contain" style={{ touchAction: 'pan-y' }}>
        {processedNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 px-6">
            {notes.length === 0 ? (
              <div className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, ${categoryColor}08, ${categoryColor}04)` }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <PenLine size={28} style={{ color: categoryColor }} strokeWidth={1.5} />
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: categoryColor }}>
                        <Sparkles size={8} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-1">Bắt đầu ghi chú</p>
                <p className="text-gray-400 text-[11px] leading-relaxed max-w-[240px] mx-auto mb-4">
                  Ghi lại những gì bạn học được. Mỗi ghi chú tự động gắn timestamp để bạn dễ dàng quay lại!
                </p>
                <div className="flex flex-col gap-2 max-w-[220px] mx-auto">
                  <button onClick={handleQuickMark} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] text-white transition-all active:scale-95" style={{ background: `linear-gradient(135deg, ${categoryColor}, ${categoryColor}cc)`, boxShadow: `0 2px 12px ${categoryColor}30` }}>
                    <Zap size={13} /> Đánh dấu nhanh tại {formatTime(currentTime)}
                  </button>
                  <div className="flex gap-1.5 justify-center flex-wrap">
                    {NOTE_TAGS.slice(0, 4).map(t => (
                      <button key={t.id} onClick={() => { setSelectedTag(t.id); setTimeout(() => inputRef.current?.focus(), 50); }} className="text-[9px] px-2.5 py-1 rounded-full flex items-center gap-1 transition-all hover:scale-105 active:scale-95" style={{ background: `${t.color}10`, color: t.color, border: `1px solid ${t.color}20` }}>
                        {t.emoji} {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <Search size={24} className="text-gray-200 mx-auto mb-2" />
                <p className="text-gray-400 text-xs mb-1">Không tìm thấy ghi chú</p>
                <button onClick={() => { setFilterTag(null); setSearchQuery(''); }} className="text-[11px] mt-1" style={{ color: categoryColor }}>Xem tất cả</button>
              </div>
            )}
          </div>
        ) : (
          <div className="px-3 py-2 space-y-1.5">
            {processedNotes.some(n => n.pinned) && !filterTag && (
              <div className="flex items-center gap-1.5 px-1 pt-1 pb-0.5">
                <Pin size={9} className="text-amber-400 fill-amber-400" />
                <span className="text-[9px] text-amber-500 uppercase tracking-wider">Đã ghim</span>
              </div>
            )}
            {processedNotes.map((n, idx) => {
              const isPinnedSection = n.pinned;
              const prevWasPinned = idx > 0 && processedNotes[idx - 1].pinned;
              const showUnpinnedHeader = !isPinnedSection && prevWasPinned && !filterTag;
              return (
                <div key={n.id} className="contents-wrapper">
                  {showUnpinnedHeader && (
                    <div className="flex items-center gap-1.5 px-1 pt-2 pb-0.5">
                      <Clock size={9} className="text-gray-300" />
                      <span className="text-[9px] text-gray-400 uppercase tracking-wider">Theo thời gian</span>
                    </div>
                  )}
                  <NoteCard
                    note={n} categoryColor={categoryColor} onSeekTo={onSeekTo}
                    onEdit={() => handleStartEdit(n)} onDelete={() => handleDelete(n.id)}
                    onTogglePin={() => handleTogglePin(n.id)} onToggleTag={(tagId) => handleToggleTag(n.id, tagId)}
                    isEditing={editingId === n.id} editText={editText} setEditText={setEditText}
                    onSaveEdit={handleSaveEdit} onCancelEdit={() => { setEditingId(null); setEditText(''); }}
                    editInputRef={editInputRef}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Quick templates ── */}
      <AnimatePresence>
        {showTemplates && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-3 py-2 border-t border-gray-100">
              <p className="text-[9px] text-gray-400 uppercase tracking-wider mb-1.5 px-1">Mẫu ghi nhanh</p>
              <div className="flex gap-1.5 flex-wrap">
                {QUICK_TEMPLATES.map((tpl, i) => (
                  <button key={i} onClick={() => handleUseTemplate(tpl)} className="text-[10px] px-2.5 py-1.5 rounded-xl flex items-center gap-1 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-all active:scale-95 border border-gray-100">
                    {tpl.emoji} {NOTE_TAGS.find(t => t.id === tpl.tag)?.label}
                  </button>
                ))}
                <button onClick={handleQuickMark} className="text-[10px] px-2.5 py-1.5 rounded-xl flex items-center gap-1 transition-all active:scale-95 border" style={{ background: `${categoryColor}08`, color: categoryColor, borderColor: `${categoryColor}15` }}>
                  <Zap size={10} /> Đánh dấu nhanh
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Tag selector ── */}
      <AnimatePresence>
        {selectedTag && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-1.5 border-t border-gray-50">
              <span className="text-[9px] text-gray-400">Tag:</span>
              {NOTE_TAGS.map(t => (
                <button key={t.id} onClick={() => setSelectedTag(prev => prev === t.id ? undefined : t.id)} className={`text-[10px] px-2 py-1 rounded-full flex items-center gap-0.5 transition-all ${selectedTag === t.id ? 'shadow-sm' : ''}`} style={selectedTag === t.id ? { background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}25` } : { background: '#f9fafb', color: '#9ca3af' }}>
                  {t.emoji}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Input area ── */}
      <div className="p-3 border-t border-gray-100" style={{ touchAction: 'auto' }}>
        <AnimatePresence>
          {noteText.length > 0 && autoDetectTag(noteText) && !selectedTag && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-1.5">
              <div className="flex items-center gap-1.5 px-1">
                <Sparkles size={9} style={{ color: categoryColor }} />
                <span className="text-[9px] text-gray-400">Tự động: {getTagInfo(autoDetectTag(noteText))?.emoji} {getTagInfo(autoDetectTag(noteText))?.label}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex gap-2 items-end">
          <button onClick={() => setShowTemplates(p => !p)} className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${showTemplates ? 'bg-gray-200' : 'bg-gray-50 hover:bg-gray-100'}`} title="Mẫu ghi nhanh">
            {selectedTag ? (<span className="text-sm">{getTagInfo(selectedTag)?.emoji}</span>) : (<Lightbulb size={14} className="text-gray-400" />)}
          </button>
          <div className="flex-1 relative">
            <textarea ref={inputRef} value={noteText} onChange={e => setNoteText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave(); } }} placeholder={`Ghi chú tại ${formatTime(currentTime)}...`} maxLength={500} rows={1} className="w-full bg-gray-50 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 placeholder:text-gray-300 outline-none border border-gray-100 focus:border-gray-300 resize-none pr-10" style={{ minHeight: 38, maxHeight: 80 }} onInput={e => { const t = e.currentTarget; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 80) + 'px'; }} />
            {noteText.length > 0 && (<span className={`absolute right-2.5 bottom-2 text-[8px] ${noteText.length > 400 ? 'text-amber-500' : 'text-gray-200'}`}>{noteText.length}/500</span>)}
          </div>
          <button onClick={handleSave} disabled={!noteText.trim()} className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-25 active:scale-90" style={{ background: noteText.trim() ? `linear-gradient(135deg, ${categoryColor}, ${categoryColor}cc)` : `${categoryColor}20` }}>
            <Send size={13} className="text-white ml-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SELF-ASSESSMENT STARS
   ═══════════════���═══════════════════════════════════════════════ */
function SelfAssessmentStars({
  rating, onRate, categoryColor,
}: {
  rating: number;
  onRate: (r: number) => void;
  categoryColor: string;
}) {
  const labels = ['', 'Chưa hiểu', 'Hiểu ít', 'Tạm được', 'Hiểu rõ', 'Nắm vững'];
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-gray-500 text-[11px]">Bạn hiểu bài này thế nào?</p>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map(s => (
          <button key={s} onClick={() => onRate(s)} className="transition-transform active:scale-90">
            <Star
              size={22}
              className={`transition-all ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
              style={s <= rating ? { filter: `drop-shadow(0 0 4px ${categoryColor}60)` } : {}}
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <motion.span
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px]"
          style={{ color: categoryColor }}
        >
          {labels[rating]}
        </motion.span>
      )}
    </div>
  );
}

/* ══════════════════��════════════════════════════════════════════
   SPACED REPETITION SCHEDULER
   ═══════════════════════════════════════════════════════════════ */
function SpacedRepetitionScheduler({
  selfRating, onSchedule, categoryColor, scheduledInterval,
}: {
  selfRating: number;
  onSchedule: (hours: number) => void;
  categoryColor: string;
  scheduledInterval: number | null;
}) {
  const recommendedIdx = selfRating <= 2 ? 0 : selfRating <= 3 ? 1 : selfRating <= 4 ? 2 : 3;

  if (scheduledInterval !== null) {
    const scheduled = SR_INTERVALS.find(i => i.hours === scheduledInterval);
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 bg-emerald-500/10 rounded-full px-3 py-1.5 border border-emerald-500/15">
        <Bell size={12} className="text-emerald-400" />
        <span className="text-emerald-400 text-[11px]">Nhắc ôn sau {scheduled?.label}</span>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xs">
      <div className="flex items-center gap-1.5 mb-2 justify-center">
        <Repeat2 size={12} style={{ color: categoryColor }} />
        <span className="text-gray-500 text-[11px]">Lên lịch ôn tập</span>
      </div>
      <div className="flex gap-1.5 justify-center flex-wrap">
        {SR_INTERVALS.map((interval, idx) => (
          <button
            key={interval.hours}
            onClick={() => {
              onSchedule(interval.hours);
              toast.success(`Sẽ nhắc ôn sau ${interval.label}`, { duration: 2000 });
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] border transition-all ${
              idx === recommendedIdx
                ? 'border-gray-300 bg-gray-100 text-gray-900'
                : 'border-gray-200 bg-gray-50 text-gray-500'
            }`}
          >
            <span>{interval.emoji}</span>
            {interval.label}
            {idx === recommendedIdx && <span className="text-[8px] px-1 py-0.5 rounded-full ml-0.5" style={{ background: `${categoryColor}30`, color: categoryColor }}>Nên</span>}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1 mt-2.5 justify-center">
        <span className="text-[9px] text-gray-400">Đường cong quên lãng:</span>
        <div className="flex items-end gap-[2px] h-3">
          {SR_INTERVALS.map((interval, i) => (
            <div
              key={i}
              className="w-[6px] rounded-sm transition-all"
              style={{
                height: `${(interval.retentionPct / 100) * 12}px`,
                background: i === recommendedIdx ? categoryColor : 'rgba(0,0,0,0.1)',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PRACTICE FLASHCARDS OVERLAY
   ═══════════════════════════════════════════════════════════════ */
function FlashcardsOverlay({
  keyPoints, knowledgeCards, categoryColor, onClose,
}: {
  keyPoints: string[];
  knowledgeCards: KnowledgeCard[];
  categoryColor: string;
  onClose: () => void;
}) {
  const allCards = [
    ...keyPoints.map((p, i) => ({ front: `Điểm chính #${i + 1}`, back: p, emoji: '📌' })),
    ...knowledgeCards.map(k => ({ front: 'Kiến thức bổ sung', back: k.text, emoji: k.emoji })),
  ];
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Set<number>>(new Set());

  const handleNext = (didMaster: boolean) => {
    if (didMaster) setMastered(prev => new Set(prev).add(currentCard));
    setFlipped(false);
    setTimeout(() => {
      if (currentCard < allCards.length - 1) setCurrentCard(c => c + 1);
      else {
        toast.success(`Hoàn tất! ${mastered.size + (didMaster ? 1 : 0)}/${allCards.length} đã thuộc`, { duration: 2000 });
        onClose();
      }
    }, 200);
  };

  const card = allCards[currentCard];
  const progressPct = ((currentCard + 1) / allCards.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[55] bg-white flex flex-col items-center justify-center p-5"
      onClick={e => e.stopPropagation()}
    >
      <div className="w-full max-w-sm flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers size={15} style={{ color: categoryColor }} />
          <span className="text-gray-900 text-sm">Flashcards</span>
          <span className="text-gray-400 text-[10px]">{currentCard + 1}/{allCards.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 text-[10px]">{mastered.size} thuộc</span>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
            <X size={12} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="w-full max-w-sm h-1 bg-gray-200 rounded-full mb-5">
        <div className="h-full rounded-full transition-all" style={{ width: `${progressPct}%`, background: categoryColor }} />
      </div>

      <motion.div key={currentCard} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-full max-w-sm">
        <button
          onClick={() => setFlipped(f => !f)}
          className="w-full min-h-[180px] rounded-3xl border border-gray-200 p-6 text-center transition-all shadow-sm"
          style={{
            background: flipped ? `linear-gradient(135deg, ${categoryColor}10, ${categoryColor}05)` : '#f9fafb',
            borderColor: flipped ? `${categoryColor}30` : '#e5e7eb',
          }}
        >
          {!flipped ? (
            <div className="flex flex-col items-center gap-3">
              <span className="text-3xl">{card.emoji}</span>
              <p className="text-gray-700 text-sm">{card.front}</p>
              <span className="text-[10px] text-gray-400 mt-2">Chạm để lật</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <p className="text-gray-900 text-sm leading-relaxed">{card.back}</p>
            </div>
          )}
        </button>
      </motion.div>

      {flipped && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 mt-5">
          <button onClick={() => handleNext(false)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-red-50 text-red-500 text-xs border border-red-200">
            Ôn lại
          </button>
          <button onClick={() => handleNext(true)} className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-50 text-emerald-600 text-xs border border-emerald-200">
            Đã thuộc
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ACTIVE RECALL PROMPT
   ═══════════════════════════════════════════════════════════════ */
function ActiveRecallPrompt({
  onSubmit, onSkip, categoryColor,
}: {
  onSubmit: (text: string) => void;
  onSkip: () => void;
  categoryColor: string;
}) {
  const [text, setText] = useState('');
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-xs bg-white rounded-3xl p-5 border border-gray-200 shadow-xl"
      style={{ boxShadow: `0 0 40px ${categoryColor}10` }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${categoryColor}20` }}>
          <Brain size={16} style={{ color: categoryColor }} />
        </div>
        <div>
          <p className="text-gray-900 text-xs">Active Recall</p>
          <p className="text-gray-400 text-[10px]">Viết lại những gì bạn nhớ</p>
        </div>
      </div>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Bạn vừa học được gì từ video này?..."
        className="w-full bg-gray-50 rounded-2xl px-4 py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none border border-gray-200 focus:border-gray-400 resize-none min-h-[80px] mb-3"
      />
      <div className="flex gap-2">
        <button onClick={onSkip} className="flex-1 py-2 rounded-full bg-gray-50 text-gray-400 text-xs border border-gray-200">
          Bỏ qua
        </button>
        <button
          onClick={() => {
            if (text.trim()) {
              onSubmit(text.trim());
              toast.success('Active recall giúp ghi nhớ gấp 3 lần!', { duration: 2000 });
            } else onSkip();
          }}
          className="flex-1 py-2 rounded-full text-white text-xs"
          style={{ background: categoryColor }}
        >
          Xác nhận
        </button>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SKILL PROGRESS RING (CSS only, no motion SVG)
   ═══════════════════════════════════════════════════════════════ */
function SkillProgressRing({ pct, color, size = 28 }: { pct: number; color: string; size?: number }) {
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COMPREHENSIVE COMMENTS PANEL
   ═══════════════════════════════════════════════════════════════ */

const COMMENT_REACTIONS = [
  { id: 'fire', emoji: '🔥', label: 'Hay' },
  { id: 'brain', emoji: '🧠', label: 'Học được' },
  { id: 'clap', emoji: '👏', label: 'Giỏi' },
  { id: 'heart', emoji: '❤️', label: 'Yêu' },
  { id: 'laugh', emoji: '😂', label: 'Haha' },
  { id: 'wow', emoji: '😮', label: 'Wow' },
];

const SORT_OPTIONS = [
  { id: 'hot', label: 'Nổi bật', icon: '🔥' },
  { id: 'newest', label: 'Mới nhất', icon: '🕐' },
  { id: 'oldest', label: 'Cũ nhất', icon: '📅' },
] as const;

type SortOption = typeof SORT_OPTIONS[number]['id'];

const MAX_COMMENT_LENGTH = 500;

function getTotalCommentCount(comments: MockComment[]): number {
  return comments.reduce((sum, c) => sum + 1 + (c.replies?.length || 0), 0);
}

function CommentItem({
  comment,
  categoryColor,
  onReply,
  onSeekTo,
  isReply = false,
  depth = 0,
}: {
  comment: MockComment;
  categoryColor: string;
  onReply: (author: string, parentId: string) => void;
  onSeekTo?: (time: number) => void;
  isReply?: boolean;
  depth?: number;
}) {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [localLikes, setLocalLikes] = useState(comment.likes);
  const [localDislikes, setLocalDislikes] = useState(comment.dislikes || 0);
  const [showReplies, setShowReplies] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [localReactions, setLocalReactions] = useState<Record<string, number>>(comment.reactions || {});
  const [myReaction, setMyReaction] = useState<string | null>(null);
  const [showActions, setShowActions] = useState(false);
  const [sameQuestion, setSameQuestion] = useState(false);
  const [localSameQ, setLocalSameQ] = useState(comment.sameQuestionCount || 0);
  const [likeAnim, setLikeAnim] = useState(false);
  const reactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLike = () => {
    if (liked) { setLiked(false); setLocalLikes(l => l - 1); }
    else {
      setLiked(true); setLocalLikes(l => l + 1);
      if (disliked) { setDisliked(false); setLocalDislikes(d => d - 1); }
      setLikeAnim(true);
      setTimeout(() => setLikeAnim(false), 600);
    }
  };

  const handleDislike = () => {
    if (disliked) { setDisliked(false); setLocalDislikes(d => d - 1); }
    else {
      setDisliked(true); setLocalDislikes(d => d + 1);
      if (liked) { setLiked(false); setLocalLikes(l => l - 1); }
    }
  };

  const handleReaction = (emoji: string) => {
    if (myReaction === emoji) {
      setLocalReactions(prev => { const n = { ...prev }; n[emoji] = Math.max(0, (n[emoji] || 1) - 1); if (n[emoji] === 0) delete n[emoji]; return n; });
      setMyReaction(null);
    } else {
      if (myReaction) {
        setLocalReactions(prev => { const n = { ...prev }; n[myReaction!] = Math.max(0, (n[myReaction!] || 1) - 1); if (n[myReaction!] === 0) delete n[myReaction!]; return n; });
      }
      setLocalReactions(prev => ({ ...prev, [emoji]: (prev[emoji] || 0) + 1 }));
      setMyReaction(emoji);
    }
    setShowReactions(false);
  };

  const handleSameQuestion = () => {
    if (sameQuestion) { setSameQuestion(false); setLocalSameQ(s => s - 1); }
    else { setSameQuestion(true); setLocalSameQ(s => s + 1); }
  };

  const handleCopyText = () => {
    try { const ta = document.createElement('textarea'); ta.value = comment.text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); } catch {}
    toast.success('Đã copy bình luận!', { icon: '📋', duration: 1200 });
    setShowActions(false);
  };

  const handleTimestampClick = () => {
    if (comment.timestampRef !== undefined && onSeekTo) onSeekTo(comment.timestampRef);
  };

  const renderText = (text: string) => {
    const parts = text.split(/(@\w+[\s\w]*?\b)/g);
    return parts.map((part, i) => {
      if (part.startsWith('@')) {
        return <span key={i} className="text-[11px]" style={{ color: categoryColor }}>{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const replyCount = comment.replies?.length || 0;

  return (
    <div className={`${isReply ? 'ml-9' : ''}`}>
      <div className="flex gap-2.5 group relative">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${comment.isInstructor ? 'ring-2' : ''}`}
            style={{
              background: comment.isInstructor ? `${categoryColor}15` : '#f3f4f6',
              ...(comment.isInstructor ? { boxShadow: `0 0 0 2px ${categoryColor}` } : {}),
            }}
          >
            {comment.avatar}
          </div>
          {comment.level && (
            <div className="absolute -bottom-0.5 -right-0.5 min-w-[14px] h-[14px] rounded-full bg-white flex items-center justify-center border border-gray-200">
              <span className="text-[7px] text-gray-500">{comment.level}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Author row */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-[11px] ${comment.isInstructor ? '' : 'text-gray-700'}`} style={comment.isInstructor ? { color: categoryColor } : {}}>
              {comment.author}
            </span>
            {comment.badge && <span className="text-[10px]">{comment.badge}</span>}
            {comment.isInstructor && (
              <span className="text-[8px] px-1.5 py-[1px] rounded-full text-white flex items-center gap-0.5" style={{ background: categoryColor }}>
                <BadgeCheck size={7} /> Giảng viên
              </span>
            )}
            {comment.isVerifiedAnswer && (
              <span className="text-[8px] px-1.5 py-[1px] rounded-full bg-emerald-50 text-emerald-600 flex items-center gap-0.5">
                <ShieldCheck size={7} /> Đã xác nhận
              </span>
            )}
            {comment.isPinned && (
              <span className="text-[8px] px-1.5 py-[1px] rounded-full bg-amber-50 text-amber-600 flex items-center gap-0.5">
                <Pin size={7} /> Ghim
              </span>
            )}
            <span className="text-gray-400 text-[10px]">{comment.time}</span>
          </div>

          {/* Question tag */}
          {comment.isQuestion && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-[9px] px-1.5 py-[2px] rounded-full bg-blue-50 text-blue-600 flex items-center gap-0.5">
                <CircleHelp size={8} /> Câu hỏi
              </span>
            </div>
          )}

          {/* Comment text */}
          <p className="text-gray-600 text-[12px] mt-1 leading-[1.6]">{renderText(comment.text)}</p>

          {/* Timestamp reference */}
          {comment.timestampRef !== undefined && (
            <button onClick={handleTimestampClick} className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <Play size={8} className="text-gray-500" fill="currentColor" />
              <span className="text-[10px]" style={{ color: categoryColor }}>{formatTime(comment.timestampRef)}</span>
            </button>
          )}

          {/* Instructor heart */}
          {comment.isHearted && (
            <div className="flex items-center gap-1 mt-1">
              <Heart size={10} className="text-red-400 fill-red-400" />
              <span className="text-[9px] text-red-400">Giảng viên đã thích</span>
            </div>
          )}

          {/* Emoji reactions row */}
          {Object.keys(localReactions).length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {Object.entries(localReactions).filter(([, v]) => v > 0).map(([emoji, count]) => (
                <button
                  key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className={`inline-flex items-center gap-0.5 px-1.5 py-[2px] rounded-full text-[10px] transition-all ${myReaction === emoji ? 'bg-gray-200 ring-1' : 'bg-gray-100 hover:bg-gray-200'}`}
                  style={myReaction === emoji ? { ringColor: categoryColor } : {}}
                >
                  {emoji} <span className="text-gray-500">{count}</span>
                </button>
              ))}
            </div>
          )}

          {/* Action row */}
          <div className="flex items-center gap-3 mt-2">
            {/* Like */}
            <button onClick={handleLike} className="flex items-center gap-1 group/like">
              <span className={`transition-transform ${likeAnim ? 'scale-125' : ''}`}>
                <ThumbsUp size={12} className={`transition-colors ${liked ? '' : 'text-gray-400 group-hover/like:text-gray-600'}`} style={liked ? { color: categoryColor } : {}} fill={liked ? 'currentColor' : 'none'} />
              </span>
              <span className={`text-[10px] ${liked ? '' : 'text-gray-400'}`} style={liked ? { color: categoryColor } : {}}>{localLikes > 0 ? localLikes : ''}</span>
            </button>

            {/* Dislike */}
            <button onClick={handleDislike} className="flex items-center gap-1 group/dislike">
              <ThumbsDown size={12} className={`transition-colors ${disliked ? 'text-gray-600' : 'text-gray-400 group-hover/dislike:text-gray-500'}`} fill={disliked ? 'currentColor' : 'none'} />
              {localDislikes > 0 && <span className="text-[10px] text-gray-400">{localDislikes}</span>}
            </button>

            {/* Quick reaction trigger */}
            <div className="relative">
              <button
                onClick={() => { setShowReactions(!showReactions); if (reactionTimeoutRef.current) clearTimeout(reactionTimeoutRef.current); reactionTimeoutRef.current = setTimeout(() => setShowReactions(false), 4000); }}
                className="flex items-center gap-0.5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <SmilePlus size={12} />
              </button>
              <AnimatePresence>
                {showReactions && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute bottom-full left-0 mb-1 flex gap-0.5 bg-white border border-gray-200 rounded-full px-1.5 py-1 shadow-xl z-10"
                  >
                    {COMMENT_REACTIONS.map(r => (
                      <button
                        key={r.id}
                        onClick={() => handleReaction(r.emoji)}
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm hover:bg-gray-100 transition-all hover:scale-110 ${myReaction === r.emoji ? 'bg-gray-200 scale-110' : ''}`}
                        title={r.label}
                      >
                        {r.emoji}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Reply */}
            {!isReply && (
              <button onClick={() => onReply(comment.author, comment.id)} className="text-gray-400 hover:text-gray-600 text-[10px] flex items-center gap-0.5 transition-colors">
                <Reply size={11} /> Trả lời
              </button>
            )}
            {isReply && (
              <button onClick={() => onReply(comment.author, comment.id)} className="text-gray-400 hover:text-gray-600 text-[10px] flex items-center gap-0.5 transition-colors">
                <Reply size={10} /> Trả lời
              </button>
            )}

            {/* Same question */}
            {comment.isQuestion && (
              <button onClick={handleSameQuestion} className={`text-[10px] flex items-center gap-0.5 transition-colors ${sameQuestion ? 'text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}>
                <ArrowUp size={10} /> Cùng hỏi{localSameQ > 0 ? ` (${localSameQ})` : ''}
              </button>
            )}

            {/* More actions */}
            <div className="relative ml-auto">
              <button onClick={() => setShowActions(!showActions)} className="text-gray-300 hover:text-gray-500 transition-colors opacity-0 group-hover:opacity-100">
                <MoreHorizontal size={14} />
              </button>
              <AnimatePresence>
                {showActions && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xl z-10 min-w-[130px]"
                  >
                    <button onClick={handleCopyText} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-gray-600 hover:bg-gray-50 transition-colors">
                      <Copy size={11} /> Copy nội dung
                    </button>
                    <button onClick={() => { toast.success('Đã báo cáo!', { icon: '🚩', duration: 1500 }); setShowActions(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-red-500 hover:bg-gray-50 transition-colors">
                      <Flag size={11} /> Báo cáo
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Show replies toggle */}
          {!isReply && replyCount > 0 && (
            <button onClick={() => setShowReplies(!showReplies)} className="flex items-center gap-1.5 mt-2.5 group/toggle">
              <div className="h-px w-6 bg-gray-200" />
              <span className="text-[10px] transition-colors" style={{ color: categoryColor }}>
                {showReplies ? 'Ẩn' : 'Xem'} {replyCount} phản hồi
              </span>
              <ChevronDown size={10} style={{ color: categoryColor }} className={`transition-transform ${showReplies ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Replies */}
      <AnimatePresence>
        {showReplies && comment.replies && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-2.5 space-y-3 border-l-2 border-gray-200 ml-4">
              {comment.replies.map(reply => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  categoryColor={categoryColor}
                  onReply={onReply}
                  onSeekTo={onSeekTo}
                  isReply
                  depth={depth + 1}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CommentsPanel({
  comments: initialComments,
  onClose,
  categoryColor,
  videoAuthor,
  onSeekTo,
}: {
  comments: MockComment[];
  onClose: () => void;
  categoryColor: string;
  videoAuthor?: string;
  onSeekTo?: (time: number) => void;
}) {
  const [commentText, setCommentText] = useState('');
  const [allComments, setAllComments] = useState<MockComment[]>(initialComments);
  const [sortBy, setSortBy] = useState<SortOption>('hot');
  const [showSortOptions, setShowSortOptions] = useState(false);
  const [replyTarget, setReplyTarget] = useState<{ author: string; parentId: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; moved: boolean } | null>(null);

  const totalCount = useMemo(() => getTotalCommentCount(allComments), [allComments]);

  // Sort comments
  const sortedComments = useMemo(() => {
    const pinned = allComments.filter(c => c.isPinned);
    const rest = allComments.filter(c => !c.isPinned);

    let sorted: MockComment[];
    switch (sortBy) {
      case 'newest':
        sorted = [...rest]; // already in time order for mock
        break;
      case 'oldest':
        sorted = [...rest].reverse();
        break;
      case 'hot':
      default:
        sorted = [...rest].sort((a, b) => {
          const scoreA = a.likes + (a.replies?.length || 0) * 3 + (a.isQuestion ? 10 : 0) + (a.isVerifiedAnswer ? 20 : 0);
          const scoreB = b.likes + (b.replies?.length || 0) * 3 + (b.isQuestion ? 10 : 0) + (b.isVerifiedAnswer ? 20 : 0);
          return scoreB - scoreA;
        });
        break;
    }
    return [...pinned, ...sorted];
  }, [allComments, sortBy]);

  const handleReply = (author: string, parentId: string) => {
    setReplyTarget({ author, parentId });
    setCommentText(`@${author} `);
    inputRef.current?.focus();
  };

  const handleSubmit = () => {
    const text = commentText.trim();
    if (!text || text.length > MAX_COMMENT_LENGTH) return;
    setIsSubmitting(true);

    const newComment: MockComment = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      author: 'Bạn',
      avatar: '😊',
      text,
      likes: 0,
      time: 'Vừa xong',
      level: 5,
    };

    setTimeout(() => {
      if (replyTarget) {
        setAllComments(prev => prev.map(c => {
          if (c.id === replyTarget.parentId) {
            return { ...c, replies: [...(c.replies || []), newComment] };
          }
          return c;
        }));
      } else {
        setAllComments(prev => [newComment, ...prev]);
      }
      setCommentText('');
      setReplyTarget(null);
      setIsSubmitting(false);
      toast.success(replyTarget ? 'Đã trả lời!' : 'Đã bình luận!', { icon: '💬', duration: 1500 });
      setTimeout(() => {
        if (!replyTarget) listRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }, 300);
  };

  const handleDragStart = (e: React.TouchEvent) => {
    dragRef.current = { startY: e.touches[0].clientY, moved: false };
  };

  const handleDragMove = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    const deltaY = e.touches[0].clientY - dragRef.current.startY;
    if (deltaY > 10) dragRef.current.moved = true;
  };

  const handleDragEnd = () => {
    if (dragRef.current?.moved) onClose();
    dragRef.current = null;
  };

  const charCount = commentText.length;
  const charWarning = charCount > MAX_COMMENT_LENGTH * 0.8;
  const charOver = charCount > MAX_COMMENT_LENGTH;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="absolute bottom-0 left-0 right-0 z-[60] bg-white rounded-t-3xl flex flex-col border-t border-gray-200 shadow-2xl"
      style={{ maxHeight: '75%', touchAction: 'none' }}
      onClick={e => e.stopPropagation()}
      onTouchStart={e => e.stopPropagation()}
      onTouchMove={e => e.stopPropagation()}
      onTouchEnd={e => e.stopPropagation()}
    >
      {/* ── Drag handle ── */}
      <div
        className="flex justify-center pt-2 pb-1 cursor-grab active:cursor-grabbing"
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div className="w-10 h-1 rounded-full bg-gray-300" />
      </div>

      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 pt-1 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${categoryColor}15` }}>
            <MessageSquare size={14} style={{ color: categoryColor }} />
          </div>
          <div>
            <h4 className="text-gray-900 text-sm flex items-center gap-1.5">
              Bình luận
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500">{totalCount}</span>
            </h4>
            <p className="text-gray-400 text-[9px]">Cùng thảo luận & học hỏi</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {/* Sort button */}
          <div className="relative">
            <button
              onClick={() => setShowSortOptions(!showSortOptions)}
              className="h-7 px-2.5 rounded-full bg-gray-100 flex items-center gap-1 text-[10px] text-gray-500 hover:bg-gray-200 transition-colors"
            >
              {SORT_OPTIONS.find(s => s.id === sortBy)?.icon} {SORT_OPTIONS.find(s => s.id === sortBy)?.label}
              <ChevronDown size={10} className={`transition-transform ${showSortOptions ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showSortOptions && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xl z-20 min-w-[120px]"
                >
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => { setSortBy(opt.id); setShowSortOptions(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-[11px] transition-colors ${sortBy === opt.id ? 'text-gray-900 bg-gray-100' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                      {opt.icon} {opt.label}
                      {sortBy === opt.id && <Check size={10} className="ml-auto" style={{ color: categoryColor }} />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <X size={14} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="border-b border-gray-100" />

      {/* ── Comments list ── */}
      <div ref={listRef} className="flex-1 overflow-y-auto min-h-0 overscroll-contain px-4 py-3 space-y-4" style={{ touchAction: 'pan-y' }}>
        {sortedComments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3" style={{ background: `${categoryColor}10` }}>
              <MessageCircle size={28} style={{ color: categoryColor }} className="opacity-40" />
            </div>
            <p className="text-gray-400 text-sm">Chưa có bình luận</p>
            <p className="text-gray-300 text-xs mt-1">Hãy là người đầu tiên bình luận!</p>
          </div>
        ) : (
          sortedComments.map(comment => (
            <CommentItem
              key={comment.id}
              comment={comment}
              categoryColor={categoryColor}
              onReply={handleReply}
              onSeekTo={onSeekTo}
            />
          ))
        )}
      </div>

      {/* ── Input area ── */}
      <div className="border-t border-gray-100 bg-white">
        {/* Reply indicator */}
        <AnimatePresence>
          {replyTarget && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-1.5 bg-gray-50">
                <span className="text-[10px] text-gray-500 flex items-center gap-1">
                  <Reply size={10} /> Trả lời <span style={{ color: categoryColor }}>@{replyTarget.author}</span>
                </span>
                <button onClick={() => { setReplyTarget(null); setCommentText(''); }} className="text-gray-400 hover:text-gray-600">
                  <X size={12} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-3 flex gap-2 items-end">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
              placeholder={replyTarget ? `Trả lời @${replyTarget.author}...` : 'Thêm bình luận...'}
              maxLength={MAX_COMMENT_LENGTH + 50}
              className="w-full bg-gray-100 rounded-2xl px-4 py-2.5 pr-12 text-xs text-gray-900 placeholder:text-gray-400 outline-none border border-gray-200 focus:border-gray-400 transition-colors"
            />
            {/* Char counter */}
            {charCount > 0 && (
              <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-[9px] ${charOver ? 'text-red-500' : charWarning ? 'text-amber-500' : 'text-gray-300'}`}>
                {charCount}/{MAX_COMMENT_LENGTH}
              </span>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!commentText.trim() || charOver || isSubmitting}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-30"
            style={{ background: commentText.trim() && !charOver ? categoryColor : '#f3f4f6' }}
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" style={{ animation: 'spin 0.6s linear infinite' }} />
            ) : (
              <Send size={14} className="text-white ml-0.5" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   QUICK QUIZ OVERLAY
   ═══════════════════════════════════════════════════════════════ */
function QuickQuizOverlay({ quiz, categoryColor, onComplete, onDismiss }: { quiz: QuickQuizQuestion; categoryColor: string; onComplete: (correct: boolean) => void; onDismiss: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    setTimeout(() => onComplete(idx === quiz.correctIndex), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[55] bg-white/95 backdrop-blur-md flex items-center justify-center p-5"
      onClick={e => e.stopPropagation()}
    >
      <motion.div
        initial={{ scale: 0.8, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-sm bg-white rounded-3xl p-5 border border-gray-200 shadow-2xl"
        style={{ boxShadow: `0 0 60px ${categoryColor}10` }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${categoryColor}15` }}>
            <Brain size={16} style={{ color: categoryColor }} />
          </div>
          <div>
            <p className="text-gray-900 text-xs">Quick Quiz</p>
            <p className="text-gray-400 text-[10px]">Kiểm tra ngay kiến thức vừa học!</p>
          </div>
          <button onClick={onDismiss} className="ml-auto w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
            <X size={12} className="text-gray-500" />
          </button>
        </div>

        <p className="text-gray-900 text-sm mb-4 leading-relaxed">{quiz.question}</p>

        <div className="space-y-2">
          {quiz.options.map((opt, idx) => {
            let optStyle = 'border-gray-200 bg-gray-50';
            if (revealed && idx === quiz.correctIndex) optStyle = 'border-emerald-500 bg-emerald-50';
            else if (revealed && idx === selected && idx !== quiz.correctIndex) optStyle = 'border-red-500 bg-red-50';
            else if (selected === idx && !revealed) optStyle = 'border-gray-400 bg-gray-100';

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-4 py-3 rounded-2xl border text-xs text-gray-700 transition-all ${optStyle}`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 text-[10px] ${
                    revealed && idx === quiz.correctIndex ? 'bg-emerald-500 border-emerald-500 text-white' :
                    revealed && idx === selected ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300'
                  }`}>
                    {revealed && idx === quiz.correctIndex ? '✓' : revealed && idx === selected ? '✗' : String.fromCharCode(65 + idx)}
                  </div>
                  {opt}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 overflow-hidden"
            >
              <div className={`p-3 rounded-xl text-xs leading-relaxed ${selected === quiz.correctIndex ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                <div className="flex items-center gap-1.5 mb-1">
                  {selected === quiz.correctIndex ? <CheckCircle2 size={12} /> : <Lightbulb size={12} />}
                  <span>{selected === quiz.correctIndex ? 'Chính xác!' : 'Chưa đúng!'}</span>
                </div>
                {quiz.explanation}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   KNOWLEDGE CARD POPUP (timed tips during playback)
   ═════════════��═════════════════════════════════════════════════ */
function KnowledgeCardPopup({ card, categoryColor }: { card: KnowledgeCard; categoryColor: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="absolute top-16 left-4 right-16 z-25 pointer-events-none"
    >
      <div className="bg-black/70 backdrop-blur-xl rounded-2xl p-3.5 border border-white/15" style={{ borderLeftWidth: 3, borderLeftColor: categoryColor }}>
        <div className="flex items-start gap-2.5">
          <span className="text-xl flex-shrink-0">{card.emoji}</span>
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Lightbulb size={10} style={{ color: categoryColor }} />
              <span className="text-[9px] uppercase tracking-wider" style={{ color: categoryColor }}>Kiến thức</span>
            </div>
            <p className="text-white/90 text-xs leading-relaxed">{card.text}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═════════════════════���═════════════════════════════════════════
   FULL-SCREEN SHORT VIDEO CARD
   ═══════════════════════════════════════════════════════════════ */
function ShortVideoCard({
  video, isActive, isMuted, onToggleMute, onXpEarned, watchedIds,
}: {
  video: ShortVideo;
  isActive: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onXpEarned: (id: string, xp: number) => void;
  watchedIds: Set<string>;
}) {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [showKeyPoints, setShowKeyPoints] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showTapIcon, setShowTapIcon] = useState(false);
  const [hasWatched, setHasWatched] = useState(watchedIds.has(video.id));
  const [xpClaimed, setXpClaimed] = useState(watchedIds.has(video.id));
  const [activeKnowledgeCard, setActiveKnowledgeCard] = useState<KnowledgeCard | null>(null);
  const [showDesc, setShowDesc] = useState(false);

  // ── NEW: Advanced micro-learning state ──
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [learningReaction, setLearningReaction] = useState<string | null>(null);
  const [notes, setNotes] = useState<SmartNote[]>(() => getNotesFromStorage(video.id));
  const [showNotepad, setShowNotepad] = useState(false);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [selfRating, setSelfRating] = useState(0);
  const [scheduledReview, setScheduledReview] = useState<number | null>(null);
  const [showActiveRecall, setShowActiveRecall] = useState(false);
  const [recallCompleted, setRecallCompleted] = useState(false);
  const [completionStep, setCompletionStep] = useState<'claim' | 'recall' | 'rate' | 'schedule' | 'done'>('claim');

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const knowledgeCardTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shownCards = useRef(new Set<number>());

  const progress = (currentTime / video.durationSec) * 100;
  const diff = DIFF_CONFIG[video.difficulty];
  const alreadyWatched = watchedIds.has(video.id);

  // Auto-play when active
  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
      if (!alreadyWatched) {
        setCurrentTime(0);
        setHasWatched(false);
        shownCards.current.clear();
      }
    } else {
      setIsPlaying(false);
    }
  }, [isActive, alreadyWatched]);

  // Timer (respects playback speed)
  useEffect(() => {
    if (isPlaying && isActive) {
      const intervalMs = Math.round(1000 / playbackSpeed);
      intervalRef.current = setInterval(() => {
        setCurrentTime(t => {
          const next = t + 1;
          if (next >= video.durationSec) {
            setIsPlaying(false);
            setHasWatched(true);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return video.durationSec;
          }
          return next;
        });
      }, intervalMs);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, isActive, video.durationSec, playbackSpeed]);

  // Knowledge cards trigger
  useEffect(() => {
    if (!isPlaying || !isActive) return;
    const card = video.knowledgeCards.find(k => k.timestampSec === currentTime && !shownCards.current.has(k.timestampSec));
    if (card) {
      shownCards.current.add(card.timestampSec);
      setActiveKnowledgeCard(card);
      if (knowledgeCardTimeoutRef.current) clearTimeout(knowledgeCardTimeoutRef.current);
      knowledgeCardTimeoutRef.current = setTimeout(() => setActiveKnowledgeCard(null), 4000);
    }
  }, [currentTime, isPlaying, isActive, video.knowledgeCards]);

  const lastTapRef = useRef(0);
  const handleClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      setLearningReaction(r => r ? null : 'fire');
    } else {
      setIsPlaying(p => !p);
      setShowTapIcon(true);
      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);
      tapTimeoutRef.current = setTimeout(() => setShowTapIcon(false), 600);
    }
    lastTapRef.current = now;
  };

  const handleClaimXp = () => {
    if (!xpClaimed) {
      setXpClaimed(true);
      onXpEarned(video.id, video.xp);
    }
    // Start the enhanced completion flow
    setCompletionStep('recall');
  };

  const handleRecallDone = () => {
    setRecallCompleted(true);
    setCompletionStep('rate');
  };

  const handleRateAndSchedule = (r: number) => {
    setSelfRating(r);
    setCompletionStep('schedule');
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    setHasWatched(false);
    setCompletionStep('claim');
    setSelfRating(0);
    setScheduledReview(null);
    setRecallCompleted(false);
    shownCards.current.clear();
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.floor(pct * video.durationSec));
  };

  return (
    <div className="relative w-full h-full bg-black flex-shrink-0 snap-start snap-always" style={{ overscrollBehavior: 'contain' }}>
      {/* Background image */}
      <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover" style={{ filter: isPlaying ? 'brightness(0.7)' : 'brightness(0.55)' }} />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />

      {/* Full-screen touch blocker when any overlay is open */}
      {(showNotepad || showComments || showFlashcards || showQuiz) && (
        <div className="absolute inset-0 z-[55]" style={{ touchAction: 'none' }} onTouchStart={e => { e.stopPropagation(); e.preventDefault(); }} onTouchMove={e => { e.stopPropagation(); e.preventDefault(); }} onTouchEnd={e => { e.stopPropagation(); e.preventDefault(); }} />
      )}

      {/* Tap zone */}
      <div className="absolute inset-0 z-10" onClick={handleClick} />

      {/* Tap icon feedback */}
      <AnimatePresence>
        {showTapIcon && (
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.8 }} exit={{ scale: 1.5, opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <div className="w-18 h-18 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center" style={{ width: 72, height: 72 }}>
              {isPlaying ? <Play size={32} className="text-white ml-1" fill="white" /> : <Pause size={32} className="text-white" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Knowledge Card popup ═══ */}
      <AnimatePresence>
        {activeKnowledgeCard && isPlaying && (
          <KnowledgeCardPopup card={activeKnowledgeCard} categoryColor={video.categoryColor} />
        )}
      </AnimatePresence>

      {/* ═══ Progress bar (bottom edge — TikTok/Reels style) ═══ */}
      <div className="absolute bottom-0 left-0 right-0 z-30" style={{ touchAction: 'none' }}>
        {/* Time display above progress bar */}
        <div className="flex items-center px-3 pb-1">
          <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
            <Clock size={9} className="text-white/50" />
            <span className="text-[10px] text-white/60">{formatTime(currentTime)}/{formatTime(video.durationSec)}</span>
          </div>
        </div>
        {/* Progress bar */}
        <div className="w-full h-[3px] bg-white/15 cursor-pointer relative group" onClick={e => { e.stopPropagation(); handleSeek(e); }}>
          <div className="h-full rounded-full transition-all group-hover:h-[5px]" style={{ width: `${progress}%`, background: video.categoryColor }} />
          {video.knowledgeCards.map((kc, i) => (
            <div key={i} className="absolute top-[-1px] w-[5px] h-[5px] rounded-full -translate-x-1/2" style={{ left: `${(kc.timestampSec / video.durationSec) * 100}%`, background: shownCards.current.has(kc.timestampSec) ? video.categoryColor : 'rgba(255,255,255,0.35)' }} />
          ))}
        </div>
      </div>

      {/* ═══ Top-right controls: speed + mute ═══ */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5" style={{ touchAction: 'none' }}>
        <SpeedControlPill speed={playbackSpeed} onChangeSpeed={setPlaybackSpeed} />
        <button onClick={e => { e.stopPropagation(); onToggleMute(); }} className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
          {isMuted ? <VolumeX size={14} className="text-white/60" /> : <Volume2 size={14} className="text-white/60" />}
        </button>
      </div>

      {/* ═══ Right sidebar actions ═══ */}
      <div className="absolute right-3 z-20 flex flex-col items-center gap-4" style={{ bottom: 170, touchAction: 'none' }}>
        {/* Author */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center text-lg border-2 border-white/30" style={{ background: `${video.categoryColor}20` }}>
            {video.authorAvatar}
          </div>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full flex items-center justify-center border-2 border-black" style={{ background: video.categoryColor, width: 16, height: 16 }}>
            <span className="text-[7px] text-white">+</span>
          </div>
        </div>

        {/* Learning Reactions (replaces simple Like) */}
        <LearningReactionsPicker
          activeReaction={learningReaction}
          onReact={id => setLearningReaction(prev => prev === id ? null : id)}
          likeCount={video.likes + (learningReaction ? 1 : 0)}
        />

        {/* Comments */}
        <button onClick={e => { e.stopPropagation(); setShowComments(true); setIsPlaying(false); }} className="flex flex-col items-center gap-0.5 z-30">
          <MessageCircle size={22} className="text-white" strokeWidth={2} />
          <span className="text-[10px] text-white/70">{getTotalCommentCount(video.comments)}</span>
        </button>

        {/* Quick Notes */}
        <button onClick={e => { e.stopPropagation(); setShowNotepad(true); setIsPlaying(false); }} className="flex flex-col items-center gap-0.5 z-30">
          <div className="relative">
            <PenLine size={20} className="text-white" strokeWidth={2} />
            {notes.length > 0 && (
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] text-white" style={{ background: video.categoryColor }}>
                {notes.length}
              </div>
            )}
          </div>
          <span className="text-[10px] text-white/70">Notes</span>
        </button>

        {/* Bookmark */}
        <button onClick={e => { e.stopPropagation(); setBookmarked(b => !b); toast.success(bookmarked ? 'Đã bỏ lưu' : 'Đã lưu để ôn tập!', { duration: 1500 }); }} className="flex flex-col items-center gap-0.5 z-30">
          {bookmarked ? <BookmarkCheck size={20} className="text-amber-400 fill-amber-400" /> : <Bookmark size={20} className="text-white" strokeWidth={2} />}
          <span className="text-[10px] text-white/70">{bookmarked ? 'Đã lưu' : 'Lưu'}</span>
        </button>

        {/* Tips */}
        <button onClick={e => { e.stopPropagation(); setShowKeyPoints(s => !s); }} className="flex flex-col items-center gap-0.5 z-30">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: showKeyPoints ? video.categoryColor : 'rgba(255,255,255,0.12)' }}>
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-[10px] text-white/70">Tips</span>
        </button>
      </div>

      {/* ═══ Bottom content ═══ */}
      <div className="absolute bottom-0 left-0 right-14 z-20 px-4 pb-8" style={{ touchAction: 'none' }}>
        {/* Author + meta */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-white text-[13px]">@{video.author}</span>
          <div className="flex items-center gap-1 rounded-full px-2 py-0.5 bg-amber-500/15">
            <Zap size={9} className="text-amber-400" />
            <span className="text-[10px] text-amber-300">+{video.xp} XP</span>
          </div>
          {alreadyWatched && (
            <div className="flex items-center gap-1 bg-emerald-500/15 rounded-full px-1.5 py-0.5">
              <CheckCircle2 size={9} className="text-emerald-400" />
              <span className="text-[10px] text-emerald-400">Đã xem</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-white text-[15px] mb-1.5 leading-snug">{video.title}</h3>

        {/* Learning objective — compact */}
        <div className="flex items-center gap-1.5 mb-2">
          <Target size={10} className="text-amber-400 flex-shrink-0" />
          <span className="text-amber-300/70 text-[11px] line-clamp-1">{video.learningObjective}</span>
        </div>

        {/* Description toggle */}
        <button onClick={e => { e.stopPropagation(); setShowDesc(d => !d); }} className="text-left mb-2">
          <p className={`text-white/50 text-[11px] leading-relaxed ${showDesc ? '' : 'line-clamp-1'}`}>
            {video.description}
          </p>
        </button>

        {/* Inline meta: category + difficulty + skill progress + series */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* Category with skill progress ring */}
          <span className="text-[10px] rounded-full pl-1 pr-2 py-0.5 flex items-center gap-1" style={{ color: video.categoryColor, background: `${video.categoryColor}15`, border: `1px solid ${video.categoryColor}25` }}>
            <SkillProgressRing pct={alreadyWatched ? 100 : Math.round(progress)} color={video.categoryColor} size={16} />
            {video.categoryName}
          </span>
          <span className="text-[10px] rounded-full px-1.5 py-0.5" style={{ color: diff.color, background: diff.bg }}>
            {diff.icon} {diff.label}
          </span>
          {video.seriesName && (
            <span className="text-[10px] text-white/40 bg-white/8 rounded-full px-2 py-0.5">
              {video.seriesName} #{video.seriesEp}
            </span>
          )}
          <span className="text-[10px] text-white/30 flex items-center gap-1">
            <Eye size={9} /> {formatCount(video.views)}
          </span>
          {notes.length > 0 && (
            <span className="text-[10px] text-sky-300/60 flex items-center gap-1">
              <PenLine size={9} /> {notes.length}
            </span>
          )}
        </div>
      </div>

      {/* ═══ Waveform (playing) ═══ */}
      {isPlaying && isActive && (
        <div className="absolute left-4 z-20 flex items-end gap-[2px]" style={{ bottom: 138 }}>
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="w-[2px] rounded-full" style={{ background: `${video.categoryColor}50`, animation: `shorts-wave ${0.35 + Math.random() * 0.3}s ease-in-out ${i * 0.04}s infinite alternate` }} />
          ))}
        </div>
      )}

      {/* ═══ Key Points overlay ═══ */}
      <AnimatePresence>
        {showKeyPoints && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="absolute bottom-0 left-0 right-0 z-[50] bg-white rounded-t-3xl p-5 pb-8 border-t border-gray-200 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-gray-900 text-sm flex items-center gap-2">
                <Sparkles size={15} style={{ color: video.categoryColor }} />
                Điểm chính
              </h4>
              <button onClick={() => setShowKeyPoints(false)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                <X size={13} className="text-gray-500" />
              </button>
            </div>
            <div className="space-y-2.5 mb-4">
              {video.keyPoints.map((point, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${video.categoryColor}20` }}>
                    <span className="text-[10px]" style={{ color: video.categoryColor }}>{i + 1}</span>
                  </div>
                  <p className="text-gray-700 text-[13px] leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </div>
            {video.relatedLessonId && (
              <button onClick={() => navigate(`/lesson/${video.relatedLessonId}`)} className="w-full flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} style={{ color: video.categoryColor }} />
                  <span className="text-gray-600 text-xs">Học bài đầy đủ</span>
                </div>
                <ChevronRight size={14} className="text-gray-400" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Comments backdrop ═══ */}
      {showComments && (
        <div
          className="absolute inset-0 z-[59] bg-black/30"
          onClick={e => { e.stopPropagation(); setShowComments(false); }}
          style={{ touchAction: 'none' }}
        />
      )}
      {/* ═══ Comments panel ═══ */}
      <AnimatePresence>
        {showComments && (
          <CommentsPanel
            comments={video.comments}
            onClose={() => setShowComments(false)}
            categoryColor={video.categoryColor}
            videoAuthor={video.author}
            onSeekTo={(time) => { setCurrentTime(time); setShowComments(false); }}
          />
        )}
      </AnimatePresence>

      {/* ═══ Notepad overlay ═══ */}
      {showNotepad && (
        <div
          className="absolute inset-0 z-[59]"
          onClick={e => { e.stopPropagation(); setShowNotepad(false); }}
          onTouchStart={e => e.stopPropagation()}
          onTouchMove={e => e.stopPropagation()}
          onTouchEnd={e => e.stopPropagation()}
          onPointerDown={e => e.stopPropagation()}
          style={{ touchAction: 'none' }}
        />
      )}
      <AnimatePresence>
        {showNotepad && (
          <NotepadOverlay
            notes={notes}
            onUpdateNotes={setNotes}
            onClose={() => { setShowNotepad(false); }}
            onSeekTo={(time) => { setCurrentTime(time); }}
            videoTitle={video.title}
            categoryColor={video.categoryColor}
            currentTime={currentTime}
            videoDuration={video.durationSec}
            videoId={video.id}
          />
        )}
      </AnimatePresence>

      {/* ═══ Flashcards overlay ═══ */}
      <AnimatePresence>
        {showFlashcards && (
          <FlashcardsOverlay
            keyPoints={video.keyPoints}
            knowledgeCards={video.knowledgeCards}
            categoryColor={video.categoryColor}
            onClose={() => setShowFlashcards(false)}
          />
        )}
      </AnimatePresence>

      {/* ═══ Quick Quiz overlay ═══ */}
      <AnimatePresence>
        {showQuiz && video.quickQuiz && (
          <QuickQuizOverlay
            quiz={video.quickQuiz}
            categoryColor={video.categoryColor}
            onComplete={(correct) => {
              if (correct) toast.success('🎉 Chính xác! +5 XP Bonus', { duration: 2000 });
              setTimeout(() => setShowQuiz(false), 3000);
            }}
            onDismiss={() => setShowQuiz(false)}
          />
        )}
      </AnimatePresence>

      {/* ═══ Completion overlay — Enhanced multi-step flow ═══ */}
      <AnimatePresence>
        {hasWatched && !isPlaying && !showQuiz && !showComments && !showKeyPoints && !showNotepad && !showFlashcards && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/55 backdrop-blur-sm flex flex-col items-center justify-center z-[45]" onClick={e => e.stopPropagation()}>
            <motion.div initial={{ scale: 0.7, y: 30 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 300 }} className="flex flex-col items-center px-6 w-full">

              {/* ── Step: CLAIM XP ── */}
              {completionStep === 'claim' && (
                <div className="flex flex-col items-center">
                  <div className="w-18 h-18 rounded-full flex items-center justify-center mb-4" style={{ background: `linear-gradient(135deg, ${video.categoryColor}, ${video.categoryColor}99)`, boxShadow: `0 8px 30px ${video.categoryColor}40`, width: 72, height: 72 }}>
                    <CheckCircle2 size={34} className="text-white" />
                  </div>
                  <p className="text-white text-lg mb-1">Hoàn thành!</p>
                  <p className="text-white/50 text-xs mb-4">{video.learningObjective}</p>

                  {!xpClaimed ? (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClaimXp}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-sm"
                      style={{ background: `linear-gradient(135deg, ${video.categoryColor}, ${video.categoryColor}cc)`, boxShadow: `0 4px 16px ${video.categoryColor}40` }}
                    >
                      <Zap size={16} className="text-amber-300" />
                      Nhận +{video.xp} XP
                    </motion.button>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-emerald-500/15 rounded-full px-4 py-2 border border-emerald-500/20">
                      <CheckCircle2 size={14} className="text-emerald-400" />
                      <span className="text-emerald-400 text-sm">+{video.xp} XP đã nhận</span>
                    </div>
                  )}
                </div>
              )}

              {/* ── Step: ACTIVE RECALL ── */}
              {completionStep === 'recall' && (
                <ActiveRecallPrompt
                  onSubmit={(_text) => handleRecallDone()}
                  onSkip={() => handleRecallDone()}
                  categoryColor={video.categoryColor}
                />
              )}

              {/* ── Step: SELF-ASSESSMENT ── */}
              {completionStep === 'rate' && (
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4 w-full max-w-xs">
                  <div className="flex items-center gap-1.5 bg-emerald-500/15 rounded-full px-3 py-1.5 border border-emerald-500/20 mb-1">
                    <CheckCircle2 size={12} className="text-emerald-400" />
                    <span className="text-emerald-400 text-[11px]">+{video.xp} XP đã nhận</span>
                  </div>
                  <SelfAssessmentStars rating={selfRating} onRate={handleRateAndSchedule} categoryColor={video.categoryColor} />
                </motion.div>
              )}

              {/* ── Step: SPACED REPETITION ── */}
              {completionStep === 'schedule' && (
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4 w-full">
                  {/* Rating summary */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={14} className={s <= selfRating ? 'fill-amber-400 text-amber-400' : 'text-white/15'} />
                    ))}
                  </div>

                  <SpacedRepetitionScheduler
                    selfRating={selfRating}
                    onSchedule={(hours) => { setScheduledReview(hours); setCompletionStep('done'); }}
                    categoryColor={video.categoryColor}
                    scheduledInterval={scheduledReview}
                  />

                  <button onClick={() => setCompletionStep('done')} className="text-white/30 text-[10px] mt-1">
                    Bỏ qua
                  </button>
                </motion.div>
              )}

              {/* ── Step: DONE — show all action buttons ── */}
              {completionStep === 'done' && (
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3 w-full max-w-xs">
                  {/* Summary badges */}
                  <div className="flex items-center gap-2 flex-wrap justify-center mb-1">
                    <span className="flex items-center gap-1 bg-emerald-500/15 rounded-full px-2.5 py-1 text-emerald-400 text-[10px] border border-emerald-500/15">
                      <Zap size={10} /> +{video.xp} XP
                    </span>
                    {selfRating > 0 && (
                      <span className="flex items-center gap-1 bg-amber-500/10 rounded-full px-2.5 py-1 text-amber-300 text-[10px] border border-amber-500/15">
                        <Star size={10} className="fill-amber-400" /> {selfRating}/5
                      </span>
                    )}
                    {recallCompleted && (
                      <span className="flex items-center gap-1 bg-purple-500/10 rounded-full px-2.5 py-1 text-purple-300 text-[10px] border border-purple-500/15">
                        <Brain size={10} /> Recall
                      </span>
                    )}
                    {scheduledReview !== null && (
                      <span className="flex items-center gap-1 bg-sky-500/10 rounded-full px-2.5 py-1 text-sky-300 text-[10px] border border-sky-500/15">
                        <Bell size={10} /> Ôn tập
                      </span>
                    )}
                  </div>

                  {/* Action buttons grid */}
                  <div className="grid grid-cols-2 gap-2 w-full">
                    {video.quickQuiz && (
                      <button onClick={() => setShowQuiz(true)} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-white/8 text-white text-xs border border-white/8">
                        <Brain size={13} style={{ color: video.categoryColor }} />
                        Quick Quiz
                      </button>
                    )}
                    <button onClick={() => setShowFlashcards(true)} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-white/8 text-white text-xs border border-white/8">
                      <Layers size={13} style={{ color: video.categoryColor }} />
                      Flashcards
                    </button>
                    <button onClick={handleReplay} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-white/8 text-white text-xs border border-white/8">
                      <RotateCcw size={13} /> Xem lại
                    </button>
                    {video.relatedLessonId && (
                      <button onClick={() => navigate(`/lesson/${video.relatedLessonId}`)} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl text-white text-xs border" style={{ borderColor: `${video.categoryColor}30`, background: `${video.categoryColor}12` }}>
                        <BookOpen size={13} style={{ color: video.categoryColor }} /> Bài đầy đủ
                      </button>
                    )}
                  </div>
                </motion.div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB SYSTEM
   ═══════════════════════════════════════════════════════════════ */
type FeedTab = 'foryou' | 'trending' | 'newest';

function FeedTabs({ active, onChange }: { active: FeedTab; onChange: (t: FeedTab) => void }) {
  const tabs: { id: FeedTab; label: string }[] = [
    { id: 'foryou', label: 'Dành cho bạn' },
    { id: 'trending', label: 'Trending' },
    { id: 'newest', label: 'Mới nhất' },
  ];
  return (
    <div className="flex items-center justify-center gap-4">
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} className="relative py-1">
          <span className={`text-[13px] transition-all ${active === t.id ? 'text-white' : 'text-white/40'}`}>{t.label}</span>
          {active === t.id && (
            <motion.div layoutId="feed-tab-indicator" className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-white rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 28 }} />
          )}
        </button>
      ))}
    </div>
  );
}

/* ═════════════════════════════���═════════════════════════════════
   CATEGORY FILTER
   ═══════════════════════════════════════════════════════════════ */
function CategoryFilter({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const filters = [{ id: 'all', label: 'Tất cả', icon: '🔥' }, ...categories.map(c => ({ id: c.id, label: c.name, icon: c.icon }))];
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-1.5">
      {filters.map(f => (
        <button key={f.id} onClick={() => onSelect(f.id)} className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] transition-all ${selected === f.id ? 'bg-white text-gray-900 shadow-lg' : 'bg-white/8 text-white/60 border border-white/8'}`}>
          <span className="text-[13px]">{f.icon}</span>
          {f.label}
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN SHORTS PAGE
   ═══════════════════════════════════════════════════════════════ */
export function ShortsPage() {
  const { userStats, completeLesson, xpMultiplier } = useApp();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [feedTab, setFeedTab] = useState<FeedTab>('foryou');
  const [showFilter, setShowFilter] = useState(true);
  const [watchedIds, setWatchedIds] = useState<Set<string>>(new Set());
  const [sessionXp, setSessionXp] = useState(0);
  const [sessionStart] = useState(Date.now());
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollRef = useRef(0);

  // Session timer
  useEffect(() => {
    const id = setInterval(() => setSessionSeconds(Math.floor((Date.now() - sessionStart) / 1000)), 1000);
    return () => clearInterval(id);
  }, [sessionStart]);

  const filteredShorts = useMemo(() => {
    let list = MOCK_SHORTS;
    if (selectedCategory !== 'all') list = list.filter(s => s.categoryId === selectedCategory);

    if (feedTab === 'trending') {
      list = [...list].sort((a, b) => b.views - a.views);
    } else if (feedTab === 'newest') {
      list = [...list].reverse();
    }
    // 'foryou' keeps default order (curated)
    return list;
  }, [selectedCategory, feedTab]);

  // Navigate to a specific video by id (from search)
  const handlePlayVideo = useCallback((videoId: string) => {
    const idx = filteredShorts.findIndex(v => v.id === videoId);
    if (idx >= 0) {
      setActiveIndex(idx);
      containerRef.current?.scrollTo({ top: idx * (containerRef.current?.clientHeight || 0), behavior: 'smooth' });
    } else {
      setSelectedCategory('all');
      setFeedTab('foryou');
      const fullIdx = MOCK_SHORTS.findIndex(v => v.id === videoId);
      if (fullIdx >= 0) {
        setTimeout(() => {
          setActiveIndex(fullIdx);
          containerRef.current?.scrollTo({ top: fullIdx * (containerRef.current?.clientHeight || 0), behavior: 'smooth' });
        }, 100);
      }
    }
    setShowSearch(false);
  }, [filteredShorts]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const scrollTop = el.scrollTop;
    const videoHeight = el.clientHeight;
    const newIndex = Math.round(scrollTop / videoHeight);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < filteredShorts.length + 1) {
      setActiveIndex(newIndex);
    }
    if (scrollTop > lastScrollRef.current + 10) setShowFilter(false);
    else if (scrollTop < lastScrollRef.current - 10) setShowFilter(true);
    lastScrollRef.current = scrollTop;
  }, [activeIndex, filteredShorts.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && activeIndex < filteredShorts.length - 1) { e.preventDefault(); scrollToIndex(activeIndex + 1); }
      else if (e.key === 'ArrowUp' && activeIndex > 0) { e.preventDefault(); scrollToIndex(activeIndex - 1); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filteredShorts.length]);

  const scrollToIndex = (index: number) => {
    containerRef.current?.scrollTo({ top: index * (containerRef.current?.clientHeight || 0), behavior: 'smooth' });
  };

  const handleXpEarned = useCallback((videoId: string, xp: number) => {
    if (watchedIds.has(videoId)) return;
    const multipliedXp = Math.floor(xp * xpMultiplier.multiplier);
    completeLesson(videoId, multipliedXp, 1);
    setWatchedIds(prev => new Set(prev).add(videoId));
    setSessionXp(prev => prev + multipliedXp);
  }, [watchedIds, xpMultiplier, completeLesson]);

  return (
    <div className="relative w-full h-full bg-black">
      <style>{`
        @keyframes shorts-wave {
          0% { height: 3px; }
          100% { height: 16px; }
        }
      `}</style>

      {/* ═══ HEADER OVERLAY ═══ */}
      <div className="absolute top-0 left-0 right-0 z-40 safe-top" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 70%, transparent 100%)' }}>
        {/* Single compact row: back + tabs + XP */}
        <div className="flex items-center justify-between px-3 pt-3 pb-1">
          <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform">
            <ArrowLeft size={16} className="text-white" />
          </button>

          {/* Feed tabs — centered */}
          <FeedTabs active={feedTab} onChange={(t) => { setFeedTab(t); setActiveIndex(0); containerRef.current?.scrollTo({ top: 0 }); }} />

          {/* Search + XP */}
          <div className="flex items-center gap-1.5">
            <button onClick={() => setShowSearch(true)} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform">
              <Search size={14} className="text-white/70" />
            </button>
            <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full px-2 py-1">
              <Zap size={10} className="text-amber-400" />
              <span className="text-[11px] text-white">{userStats.totalXp.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Category filter — auto-hide on scroll */}
        <AnimatePresence>
          {showFilter && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <CategoryFilter selected={selectedCategory} onSelect={id => { setSelectedCategory(id); setActiveIndex(0); containerRef.current?.scrollTo({ top: 0 }); }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══ VIDEO FEED ═══ */}
      <div ref={containerRef} onScroll={handleScroll} className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide" style={{ overscrollBehavior: 'contain' }}>
        {filteredShorts.map((video, index) => (
          <div key={video.id} className="w-full h-full">
            <ShortVideoCard
              video={video}
              isActive={index === activeIndex}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted(m => !m)}
              onXpEarned={handleXpEarned}
              watchedIds={watchedIds}
            />
          </div>
        ))}

        {/* ═══ END OF FEED ═══ */}
        {filteredShorts.length > 0 && (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center snap-start snap-always p-8">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#0066b3]/10 to-[#38bdf8]/10 flex items-center justify-center mb-5 border border-gray-200">
              <GraduationCap size={40} className="text-sky-500" />
            </div>
            <p className="text-gray-900 text-lg mb-1">Phiên học hoàn tất!</p>
            <p className="text-gray-400 text-sm text-center mb-5 max-w-xs">
              Bạn đã xem hết video {selectedCategory !== 'all' ? 'trong danh mục này' : ''}. Quay lại sau nhé!
            </p>

            {/* Session summary */}
            <div className="w-full max-w-xs bg-gray-50 rounded-2xl p-4 border border-gray-200 mb-5">
              <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-3">Tổng kết phiên học</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-gray-900 text-lg">{watchedIds.size}</p>
                  <p className="text-gray-400 text-[10px]">Video</p>
                </div>
                <div className="text-center">
                  <p className="text-amber-500 text-lg">+{sessionXp}</p>
                  <p className="text-gray-400 text-[10px]">XP kiếm được</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-900 text-lg">{formatTime(sessionSeconds)}</p>
                  <p className="text-gray-400 text-[10px]">Thời gian</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => { setActiveIndex(0); containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); }} className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0066b3] to-[#38bdf8] text-white text-sm flex items-center gap-2" style={{ boxShadow: '0 4px 16px rgba(0,102,179,0.3)' }}>
                <RotateCcw size={14} /> Xem lại
              </button>
              <button onClick={() => navigate('/explore')} className="px-5 py-2.5 rounded-full bg-gray-100 text-gray-700 text-sm border border-gray-200 flex items-center gap-2">
                <BookOpen size={14} /> Khám phá bài học
              </button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {filteredShorts.length === 0 && (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center p-8">
            <div className="text-5xl mb-4">🎬</div>
            <p className="text-gray-900 text-lg mb-2">Chưa có video</p>
            <p className="text-gray-400 text-sm text-center mb-4">Chưa có video nào cho danh mục này</p>
            <button onClick={() => setSelectedCategory('all')} className="px-5 py-2 rounded-full bg-gray-100 text-gray-700 text-sm border border-gray-200">Xem tất cả</button>
          </div>
        )}
      </div>

      {/* ═══ NAVIGATION DOTS ═══ */}
      <div className="absolute right-1 top-[38%] z-30 flex flex-col gap-1">
        {filteredShorts.map((v, i) => (
          <button key={v.id} onClick={() => scrollToIndex(i)} className={`rounded-full transition-all ${i === activeIndex ? 'w-1.5 h-4 bg-white' : `w-1.5 h-1.5 ${watchedIds.has(v.id) ? 'bg-emerald-400/60' : 'bg-white/25'}`}`} />
        ))}
      </div>

      {/* ═══ SCROLL HINT ═══ */}
      {activeIndex === 0 && filteredShorts.length > 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={20} className="text-white/30" />
          </motion.div>
          <span className="text-[10px] text-white/25 mt-0.5">Vuốt lên để xem thêm</span>
        </motion.div>
      )}

      {/* ═══ SEARCH OVERLAY ═══ */}
      <AnimatePresence>
        {showSearch && (
          <SearchOverlay
            open={showSearch}
            onClose={() => setShowSearch(false)}
            onPlayVideo={handlePlayVideo}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
