import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, Play, Pause, SkipBack, SkipForward, Headphones,
  Clock, Bookmark, BookmarkCheck, Share2, ChevronDown, ChevronUp,
  MessageCircle, Sparkles, Brain, ListMusic, Timer, Mic2,
  Search, Filter, TrendingUp, Star, Heart, Zap, CheckCircle2,
  Volume2, X, ChevronRight, AlertCircle, Lightbulb, Target,
  BarChart3, Moon, Sun, Repeat, Shuffle, Download,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

/* ─── Types ─── */
interface PodcastChapter {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  emoji: string;
  summary: string;
}

interface PodcastQuiz {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface PodcastEpisode {
  id: string;
  title: string;
  description: string;
  host: string;
  hostAvatar: string;
  coverImage: string;
  categoryId: string;
  categoryLabel: string;
  categoryEmoji: string;
  durationSec: number;
  publishedDate: string;
  listens: number;
  rating: number;
  tags: string[];
  chapters: PodcastChapter[];
  transcript: TranscriptSegment[];
  aiSummary: string;
  keyInsights: string[];
  quizzes: PodcastQuiz[];
  gradient: string;
  accentColor: string;
}

interface TranscriptSegment {
  startSec: number;
  endSec: number;
  speaker: string;
  text: string;
}

interface BookmarkedMoment {
  episodeId: string;
  timeSec: number;
  note: string;
  createdAt: string;
}

/* ─── Mock Data ─── */
const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-1',
    title: 'Deep Work: Nghệ thuật tập trung sâu',
    description: 'Khám phá phương pháp Deep Work của Cal Newport — cách tạo ra giá trị vượt trội trong thế giới đầy phân tâm. Từ lý thuyết đến thực hành hàng ngày.',
    host: 'Minh Thảo',
    hostAvatar: '',
    coverImage: 'https://images.unsplash.com/photo-1768295984707-64ab37e539dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB3b3Jrc3BhY2UlMjBtb3JuaW5nJTIwcm91dGluZXxlbnwxfHx8fDE3NzE5NDU4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    categoryId: 'productivity',
    categoryLabel: 'Năng suất',
    categoryEmoji: '🎯',
    durationSec: 720,
    publishedDate: '2026-02-20',
    listens: 2847,
    rating: 4.8,
    tags: ['Deep Work', 'Tập trung', 'Cal Newport'],
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    accentColor: '#f97316',
    chapters: [
      { id: 'ch1', title: 'Deep Work là gì?', startSec: 0, endSec: 150, emoji: '🧠', summary: 'Định nghĩa Deep Work vs Shallow Work và tại sao nó quan trọng trong kỷ nguyên số.' },
      { id: 'ch2', title: '4 Quy tắc vàng', startSec: 150, endSec: 340, emoji: '📐', summary: '4 chiến lược: Monastic, Bimodal, Rhythmic, Journalistic — chọn đúng phong cách cho bạn.' },
      { id: 'ch3', title: 'Xây thói quen Deep Work', startSec: 340, endSec: 520, emoji: '⚡', summary: 'Time blocking, digital detox ritual, và cách thiết kế môi trường làm việc tối ưu.' },
      { id: 'ch4', title: 'Câu chuyện thành công', startSec: 520, endSec: 650, emoji: '🏆', summary: 'Case studies: Bill Gates, J.K. Rowling, và các CEO áp dụng Deep Work.' },
      { id: 'ch5', title: 'Bắt đầu từ hôm nay', startSec: 650, endSec: 720, emoji: '🚀', summary: 'Action plan 7 ngày để bắt đầu hành trình Deep Work của riêng bạn.' },
    ],
    transcript: [
      { startSec: 0, endSec: 15, speaker: 'Host', text: 'Xin chào các bạn! Chào mừng đến với MicroLearn Podcast. Hôm nay chúng ta sẽ nói về một chủ đề cực kỳ quan trọng — Deep Work.' },
      { startSec: 15, endSec: 35, speaker: 'Host', text: 'Deep Work, hay "công việc sâu", là khái niệm được Cal Newport — giáo sư khoa học máy tính tại Georgetown — đưa ra trong cuốn sách cùng tên.' },
      { startSec: 35, endSec: 55, speaker: 'Host', text: 'Ông định nghĩa Deep Work là: "Hoạt động chuyên nghiệp được thực hiện trong trạng thái tập trung tuyệt đối, đẩy khả năng nhận thức lên giới hạn. Những nỗ lực này tạo ra giá trị mới."' },
      { startSec: 55, endSec: 80, speaker: 'Host', text: 'Ngược lại, Shallow Work — công việc nông — là những task không đòi hỏi nhận thức cao: check email, họp hành linh tinh, scroll social media.' },
      { startSec: 80, endSec: 105, speaker: 'Host', text: 'Vấn đề là: trong thế giới hiện đại, đa số chúng ta dành 60-80% thời gian cho Shallow Work mà không hề nhận ra.' },
      { startSec: 105, endSec: 130, speaker: 'Host', text: 'Nghiên cứu của Microsoft cho thấy, sau mỗi lần bị gián đoạn, não bộ cần trung bình 23 phút để quay lại trạng thái tập trung sâu.' },
      { startSec: 130, endSec: 155, speaker: 'Host', text: 'Vậy làm thế nào để thực hành Deep Work? Newport đề xuất 4 quy tắc vàng. Hãy cùng đi vào từng quy tắc nhé.' },
      { startSec: 155, endSec: 185, speaker: 'Host', text: 'Quy tắc 1: Monastic — hoàn toàn cách ly khỏi thế giới. Phù hợp với nhà nghiên cứu, tác giả. Bạn dành 100% thời gian cho công việc sâu.' },
      { startSec: 185, endSec: 220, speaker: 'Host', text: 'Quy tắc 2: Bimodal — chia thời gian thành 2 chế độ rõ ràng. Ví dụ: 4 ngày trong tuần Deep Work, 1 ngày cho meetings và email.' },
      { startSec: 220, endSec: 260, speaker: 'Host', text: 'Quy tắc 3: Rhythmic — tạo nhịp đều đặn mỗi ngày. Dành 3-4 giờ buổi sáng cho Deep Work, chiều xử lý Shallow Work. Đây là quy tắc phổ biến nhất.' },
      { startSec: 260, endSec: 300, speaker: 'Host', text: 'Quy tắc 4: Journalistic — bất cứ khi nào có khoảng trống, lập tức chuyển vào chế độ Deep Work. Đòi hỏi kỷ luật cao nhưng linh hoạt nhất.' },
      { startSec: 300, endSec: 340, speaker: 'Host', text: 'Cá nhân mình khuyên bạn bắt đầu với Rhythmic. Chọn 1 khung giờ cố định mỗi ngày, tắt mọi thông báo, và chỉ tập trung vào 1 task duy nhất.' },
      { startSec: 340, endSec: 380, speaker: 'Host', text: 'Bước tiếp theo là xây dựng ritual. Time blocking là kỹ thuật không thể thiếu — chia ngày thành các block 30-60 phút và gán task cụ thể.' },
      { startSec: 380, endSec: 420, speaker: 'Host', text: 'Digital detox ritual: Mỗi sáng, 60 phút đầu tiên không chạm điện thoại. Không email, không mạng xã hội. Dùng thời gian này để suy nghĩ, lên kế hoạch.' },
      { startSec: 420, endSec: 460, speaker: 'Host', text: 'Thiết kế môi trường: bàn làm việc sạch, tai nghe chống ồn, một ly cà phê. Não bộ liên kết môi trường với trạng thái — tạo "trigger" cho Deep Work.' },
      { startSec: 460, endSec: 520, speaker: 'Host', text: 'Một tip nữa: scorecard. Mỗi ngày, ghi lại số giờ Deep Work thực sự. Mục tiêu tối thiểu 3 giờ/ngày. Track để cải thiện.' },
      { startSec: 520, endSec: 560, speaker: 'Host', text: 'Bill Gates nổi tiếng với "Think Weeks" — tuần suy nghĩ, nơi ông cách ly hoàn toàn để đọc và suy ngẫm. Nhiều ý tưởng đột phá của Microsoft ra đời từ đây.' },
      { startSec: 560, endSec: 600, speaker: 'Host', text: 'J.K. Rowling viết Harry Potter cuối cùng trong phòng khách sạn — không internet, không khách, chỉ có bà và bản thảo.' },
      { startSec: 600, endSec: 650, speaker: 'Host', text: 'Và bạn biết không? CEO của nhiều startup thành công áp dụng "No Meeting Wednesday" — mỗi thứ 4 không họp, chỉ có Deep Work.' },
      { startSec: 650, endSec: 690, speaker: 'Host', text: 'Vậy action plan cho bạn: Ngày 1-2: Chọn 1 quy tắc phù hợp. Ngày 3-4: Time block buổi sáng. Ngày 5-6: Thêm digital detox. Ngày 7: Review và điều chỉnh.' },
      { startSec: 690, endSec: 720, speaker: 'Host', text: 'Cảm ơn bạn đã lắng nghe! Nhớ rằng: trong thế giới đầy phân tâm, khả năng tập trung sâu chính là siêu năng lực. Hẹn gặp bạn ở tập tiếp theo!' },
    ],
    aiSummary: 'Deep Work là phương pháp tập trung tuyệt đối vào công việc có giá trị cao, được Cal Newport đề xuất. 4 chiến lược chính: Monastic (cách ly hoàn toàn), Bimodal (chia 2 chế độ), Rhythmic (nhịp đều đặn — khuyên dùng cho người mới), Journalistic (linh hoạt). Xây dựng thói quen qua: time blocking, digital detox buổi sáng, thiết kế môi trường, và scorecard theo dõi. Mục tiêu: tối thiểu 3 giờ Deep Work/ngày.',
    keyInsights: [
      'Deep Work = tập trung tuyệt đối vào task đòi hỏi nhận thức cao',
      'Sau mỗi lần gián đoạn, não cần 23 phút để quay lại tập trung sâu',
      'Rhythmic (nhịp đều mỗi ngày) là chiến lược dễ bắt đầu nhất',
      '60 phút đầu ngày không điện thoại = digital detox hiệu quả',
      'Mục tiêu: tối thiểu 3 giờ Deep Work/ngày, track bằng scorecard',
    ],
    quizzes: [
      { id: 'pq1', chapterId: 'ch1', question: 'Sau mỗi lần bị gián đoạn, não cần bao lâu để tập trung sâu trở lại?', options: ['5 phút', '10 phút', '23 phút', '45 phút'], correctIndex: 2, explanation: 'Nghiên cứu của Microsoft cho thấy não cần trung bình 23 phút để quay lại trạng thái tập trung sâu sau gián đoạn.' },
      { id: 'pq2', chapterId: 'ch2', question: 'Quy tắc nào phù hợp nhất cho người mới bắt đầu Deep Work?', options: ['Monastic', 'Bimodal', 'Rhythmic', 'Journalistic'], correctIndex: 2, explanation: 'Rhythmic — tạo nhịp đều đặn mỗi ngày (VD: 3-4 giờ sáng cho Deep Work) — là chiến lược dễ duy trì nhất cho người mới.' },
      { id: 'pq3', chapterId: 'ch3', question: 'Mục tiêu Deep Work tối thiểu mỗi ngày là bao nhiêu giờ?', options: ['1 giờ', '2 giờ', '3 giờ', '5 giờ'], correctIndex: 2, explanation: 'Cal Newport khuyến nghị tối thiểu 3 giờ Deep Work mỗi ngày. Theo dõi bằng scorecard để cải thiện dần.' },
    ],
  },
  {
    id: 'pod-2',
    title: 'Giao tiếp không bạo lực (NVC)',
    description: 'Marshall Rosenberg và phương pháp NVC — 4 bước để giao tiếp chân thật, đồng cảm và giải quyết xung đột một cách hòa bình.',
    host: 'Thanh Hà',
    hostAvatar: '',
    coverImage: 'https://images.unsplash.com/photo-1767376133530-d1346f8f8a81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pY2F0aW9uJTIwc3BlYWtpbmclMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcxOTQ1ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    categoryId: 'communication',
    categoryLabel: 'Giao tiếp',
    categoryEmoji: '💬',
    durationSec: 600,
    publishedDate: '2026-02-18',
    listens: 1953,
    rating: 4.9,
    tags: ['NVC', 'Đồng cảm', 'Xung đột'],
    gradient: 'from-teal-500 via-cyan-500 to-sky-400',
    accentColor: '#14b8a6',
    chapters: [
      { id: 'nch1', title: 'NVC là gì?', startSec: 0, endSec: 120, emoji: '💚', summary: 'Giới thiệu Giao tiếp phi bạo lực của Marshall Rosenberg và tại sao nó thay đổi cuộc sống.' },
      { id: 'nch2', title: '4 Bước NVC', startSec: 120, endSec: 300, emoji: '📋', summary: 'Quan sát → Cảm xúc → Nhu cầu → Yêu cầu. Từng bước cụ thể với ví dụ.' },
      { id: 'nch3', title: 'Lắng nghe đồng cảm', startSec: 300, endSec: 450, emoji: '👂', summary: 'Kỹ thuật phản chiếu, paraphrase, và cách thực sự lắng nghe người khác.' },
      { id: 'nch4', title: 'Thực hành hàng ngày', startSec: 450, endSec: 600, emoji: '🌱', summary: 'Áp dụng NVC trong gia đình, công sở, và mạng xã hội.' },
    ],
    transcript: [
      { startSec: 0, endSec: 20, speaker: 'Host', text: 'Bạn có bao giờ nói một câu với ý tốt nhưng người nghe lại hiểu sai, dẫn đến xung đột? Hôm nay chúng ta sẽ tìm hiểu phương pháp giao tiếp có thể thay đổi mọi mối quan hệ.' },
      { startSec: 20, endSec: 50, speaker: 'Host', text: 'NVC — Nonviolent Communication — do Marshall Rosenberg, tiến sĩ tâm lý, phát triển từ những năm 1960. Ông đã dùng phương pháp này để hòa giải xung đột ở hơn 60 quốc gia.' },
      { startSec: 50, endSec: 80, speaker: 'Host', text: 'Cốt lõi của NVC là: mọi hành vi của con người đều xuất phát từ nhu cầu. Khi nhu cầu được đáp ứng, chúng ta hạnh phúc. Khi không, chúng ta phản ứng — đôi khi bạo lực.' },
      { startSec: 80, endSec: 120, speaker: 'Host', text: 'NVC giúp chúng ta nhận diện nhu cầu thực sự đằng sau cảm xúc, và biểu đạt chúng một cách không phán xét, không đổ lỗi.' },
      { startSec: 120, endSec: 160, speaker: 'Host', text: 'Bước 1: Quan sát — mô tả sự việc khách quan, không phán xét. Thay vì "Anh lúc nào cũng đi trễ", hãy nói "Tuần này anh đến muộn 3 lần".' },
      { startSec: 160, endSec: 200, speaker: 'Host', text: 'Bước 2: Cảm xúc — diễn đạt cảm xúc thật. "Khi anh đến muộn, em cảm thấy lo lắng và không được tôn trọng." Chú ý: cảm xúc, không phải suy nghĩ.' },
      { startSec: 200, endSec: 240, speaker: 'Host', text: 'Bước 3: Nhu cầu — xác định nhu cầu đằng sau cảm xúc. "Vì em cần sự đúng hẹn và tin cậy trong mối quan hệ."' },
      { startSec: 240, endSec: 300, speaker: 'Host', text: 'Bước 4: Yêu cầu — đưa ra yêu cầu cụ thể, khả thi. "Em mong anh báo trước nếu đến muộn hơn 10 phút, được không?" Yêu cầu, không phải đòi hỏi.' },
      { startSec: 300, endSec: 350, speaker: 'Host', text: 'Lắng nghe đồng cảm là nửa còn lại của NVC. Khi ai đó nói, thay vì phản bác, hãy phản chiếu: "Mình nghe bạn nói rằng... Bạn đang cảm thấy... Vì bạn cần..."' },
      { startSec: 350, endSec: 400, speaker: 'Host', text: 'Paraphrase — nhắc lại bằng lời của bạn. Không phải vẹt, mà là xác nhận bạn đã hiểu. Người nói sẽ cảm thấy được lắng nghe thực sự.' },
      { startSec: 400, endSec: 450, speaker: 'Host', text: 'Mẹo quan trọng: tách biệt "cảm xúc" và "suy nghĩ". "Tôi cảm thấy bị bỏ rơi" là suy nghĩ. "Tôi cảm thấy buồn và cô đơn" mới là cảm xúc thật.' },
      { startSec: 450, endSec: 500, speaker: 'Host', text: 'Trong gia đình: thay vì la mắng con "Con lười quá!", hãy thử "Khi con chưa dọn phòng (quan sát), mẹ cảm thấy mệt (cảm xúc), vì mẹ cần sự gọn gàng (nhu cầu)."' },
      { startSec: 500, endSec: 550, speaker: 'Host', text: 'Trong công sở: thay vì "Bạn làm sai rồi!", hãy "Tôi nhận thấy report thiếu 2 mục (quan sát). Tôi hơi lo (cảm xúc) vì deadline gần (nhu cầu). Bạn có thể bổ sung trước 5h không?"' },
      { startSec: 550, endSec: 600, speaker: 'Host', text: 'NVC không phải phép màu — nó cần luyện tập. Nhưng chỉ cần bạn bắt đầu dùng 4 bước trong 1 cuộc trò chuyện mỗi ngày, bạn sẽ thấy sự khác biệt. Cảm ơn bạn đã lắng nghe!' },
    ],
    aiSummary: 'NVC (Giao tiếp phi bạo lực) là phương pháp 4 bước: Quan sát khách quan → Diễn đạt cảm xúc thật → Xác định nhu cầu → Đưa yêu cầu cụ thể. Kết hợp lắng nghe đồng cảm (phản chiếu + paraphrase). Quan trọng: tách biệt cảm xúc thật và suy nghĩ. Áp dụng trong gia đình, công sở, mọi mối quan hệ.',
    keyInsights: [
      'Mọi hành vi xuất phát từ nhu cầu — hiểu nhu cầu = giải quyết xung đột',
      '4 bước NVC: Quan sát → Cảm xúc → Nhu cầu → Yêu cầu',
      'Phân biệt cảm xúc thật (buồn, lo) vs suy nghĩ (bị bỏ rơi, bị phản bội)',
      'Lắng nghe đồng cảm: phản chiếu + paraphrase, không phản bác',
      'Luyện tập 1 cuộc trò chuyện NVC/ngày để tạo thói quen',
    ],
    quizzes: [
      { id: 'nq1', chapterId: 'nch2', question: 'Bước đầu tiên trong NVC là gì?', options: ['Diễn đạt cảm xúc', 'Quan sát khách quan', 'Đưa yêu cầu', 'Xác định nhu cầu'], correctIndex: 1, explanation: 'Bước 1 là Quan sát — mô tả sự việc khách quan, không phán xét, không đánh giá.' },
      { id: 'nq2', chapterId: 'nch3', question: '"Tôi cảm thấy bị phản bội" là cảm xúc hay suy nghĩ?', options: ['Cảm xúc', 'Suy nghĩ', 'Cả hai', 'Không phải cả hai'], correctIndex: 1, explanation: '"Bị phản bội" là suy nghĩ/đánh giá. Cảm xúc thật ở đây có thể là "buồn", "tức giận", hoặc "thất vọng".' },
    ],
  },
  {
    id: 'pod-3',
    title: 'Tư duy First Principles',
    description: 'Học cách suy nghĩ từ gốc rễ như Elon Musk — phá bỏ giả định, xây dựng lại từ đầu, và tạo ra giải pháp đột phá.',
    host: 'Đức Anh',
    hostAvatar: '',
    coverImage: 'https://images.unsplash.com/photo-1758691736843-90f58dce465e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGJyYWluc3Rvcm0lMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzE5NDU4OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    categoryId: 'design',
    categoryLabel: 'Sáng tạo',
    categoryEmoji: '🎨',
    durationSec: 540,
    publishedDate: '2026-02-15',
    listens: 3201,
    rating: 4.7,
    tags: ['First Principles', 'Elon Musk', 'Innovation'],
    gradient: 'from-pink-500 via-rose-500 to-red-400',
    accentColor: '#ec4899',
    chapters: [
      { id: 'fch1', title: 'Tư duy theo analogy vs First Principles', startSec: 0, endSec: 130, emoji: '🔍', summary: 'Tại sao đa số suy nghĩ theo analogy (so sánh) thay vì từ gốc rễ, và vấn đề của cách tiếp cận này.' },
      { id: 'fch2', title: 'Quy trình 3 bước', startSec: 130, endSec: 300, emoji: '🔬', summary: 'Bước 1: Liệt kê giả định. Bước 2: Phá vỡ từng giả định. Bước 3: Xây lại từ sự thật cơ bản.' },
      { id: 'fch3', title: 'Case study SpaceX', startSec: 300, endSec: 440, emoji: '🚀', summary: 'Elon Musk giảm chi phí tên lửa 90% bằng cách hỏi: "Nguyên liệu thô của tên lửa giá bao nhiêu?"' },
      { id: 'fch4', title: 'Áp dụng hàng ngày', startSec: 440, endSec: 540, emoji: '💡', summary: 'First Principles trong kinh doanh, học tập, và giải quyết vấn đề cá nhân.' },
    ],
    transcript: [
      { startSec: 0, endSec: 25, speaker: 'Host', text: 'Tại sao cùng một vấn đề, có người chỉ cải tiến nhỏ, có người tạo ra đột phá? Câu trả lời nằm ở cách tư duy. Hôm nay chúng ta nói về First Principles Thinking.' },
      { startSec: 25, endSec: 55, speaker: 'Host', text: 'Đa số chúng ta suy nghĩ theo analogy — so sánh, tham khảo. "Người khác làm thế nào? OK mình cũng làm tương tự." An toàn nhưng không bao giờ tạo ra đột phá.' },
      { startSec: 55, endSec: 90, speaker: 'Host', text: 'First Principles — tư duy từ nguyên lý đầu tiên — là phân tách vấn đề thành các sự thật cơ bản nhất, rồi xây dựng lại từ đó. Aristotle đã dùng cách này 2300 năm trước.' },
      { startSec: 90, endSec: 130, speaker: 'Host', text: 'Elon Musk nói: "Suy nghĩ theo analogy giống như nấu ăn theo công thức. First Principles giống như hiểu hóa học thực phẩm — bạn có thể tạo ra bất kỳ món nào."' },
      { startSec: 130, endSec: 170, speaker: 'Host', text: 'Bước 1: Liệt kê mọi giả định về vấn đề. Viết ra tất cả những gì bạn tin là đúng. Ví dụ: "Pin xe điện đắt vì pin luôn đắt."' },
      { startSec: 170, endSec: 210, speaker: 'Host', text: 'Bước 2: Phá vỡ từng giả định. Hỏi "Điều này có thực sự đúng không? Bằng chứng ở đâu? Có ngoại lệ không?" Kiểu Socratic questioning.' },
      { startSec: 210, endSec: 260, speaker: 'Host', text: 'Bước 3: Xây lại từ sự thật cơ bản. Khi bỏ hết giả định, bạn thấy bức tranh hoàn toàn mới. Giải pháp sáng tạo xuất hiện.' },
      { startSec: 260, endSec: 300, speaker: 'Host', text: 'Câu hỏi powerful nhất: "Nếu bắt đầu từ zero, không biết gì về cách mọi người đang làm, bạn sẽ thiết kế giải pháp thế nào?"' },
      { startSec: 300, endSec: 350, speaker: 'Host', text: 'SpaceX là ví dụ kinh điển. NASA nói tên lửa giá 65 triệu USD. Musk hỏi: nguyên liệu thô — nhôm, titan, carbon fiber — giá bao nhiêu? Câu trả lời: 2% giá tên lửa.' },
      { startSec: 350, endSec: 400, speaker: 'Host', text: 'Vậy 98% còn lại là gì? Chi phí vận hành, trung gian, quy trình không hiệu quả. SpaceX xây lại từ đầu, tự sản xuất 80% linh kiện, giảm giá 90%.' },
      { startSec: 400, endSec: 440, speaker: 'Host', text: 'Tesla cũng vậy với pin. Thay vì mua pack pin đắt đỏ, Musk phân tích từng nguyên liệu: cobalt, nickel, lithium. Rồi tối ưu hóa ở cấp độ nguyên tử.' },
      { startSec: 440, endSec: 490, speaker: 'Host', text: 'Bạn không cần là Elon Musk để dùng First Principles. Ví dụ: "Tại sao tôi phải đi làm 8 tiếng/ngày?" — phá bỏ giả định → remote work, 4-day week, output-based.' },
      { startSec: 490, endSec: 540, speaker: 'Host', text: 'Bài tập cho bạn: chọn 1 vấn đề đang gặp. Viết ra 5 giả định. Phá bỏ từng cái. Xây lại giải pháp. Bạn sẽ ngạc nhiên với kết quả. Hẹn gặp tập sau!' },
    ],
    aiSummary: 'First Principles Thinking là cách tư duy phân tách vấn đề thành sự thật cơ bản nhất, phá bỏ mọi giả định, rồi xây lại giải pháp từ đầu. 3 bước: Liệt kê giả định → Phá vỡ từng giả định (Socratic questioning) → Xây lại từ sự thật. Case study: SpaceX giảm 90% chi phí tên lửa bằng cách hỏi giá nguyên liệu thô.',
    keyInsights: [
      'Analogy = an toàn nhưng không đột phá; First Principles = đột phá',
      '3 bước: Liệt kê giả định → Phá vỡ → Xây lại từ sự thật cơ bản',
      'SpaceX: nguyên liệu thô = 2% giá tên lửa → tự sản xuất 80% linh kiện',
      'Câu hỏi mạnh nhất: "Nếu bắt đầu từ zero, bạn sẽ làm thế nào?"',
      'Áp dụng hàng ngày: chọn 1 vấn đề, viết 5 giả định, phá bỏ, xây lại',
    ],
    quizzes: [
      { id: 'fq1', chapterId: 'fch1', question: 'Đa số mọi người suy nghĩ theo cách nào?', options: ['First Principles', 'Analogy (so sánh)', 'Deductive', 'Random'], correctIndex: 1, explanation: 'Đa số suy nghĩ theo analogy — tham khảo cách người khác làm rồi copy. An toàn nhưng không tạo đột phá.' },
      { id: 'fq2', chapterId: 'fch3', question: 'Nguyên liệu thô chiếm bao nhiêu % giá tên lửa truyền thống?', options: ['10%', '5%', '2%', '15%'], correctIndex: 2, explanation: 'Musk phát hiện nguyên liệu thô chỉ chiếm 2% giá thành. 98% còn lại là chi phí vận hành, trung gian không hiệu quả.' },
    ],
  },
  {
    id: 'pod-4',
    title: 'Thiền Chánh Niệm cho Dev',
    description: 'Bài thiền 9 phút thiết kế riêng cho developer — giảm stress từ debugging, tăng creativity và focus khi code.',
    host: 'An Nhiên',
    hostAvatar: '',
    coverImage: 'https://images.unsplash.com/photo-1764192114257-ae9ecf97eb6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5kZnVsbmVzcyUyMG1lZGl0YXRpb24lMjBuYXR1cmUlMjBjYWxtfGVufDF8fHx8MTc3MTk0NTg5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    categoryId: 'mindfulness',
    categoryLabel: 'Chánh niệm',
    categoryEmoji: '🧘',
    durationSec: 540,
    publishedDate: '2026-02-22',
    listens: 1420,
    rating: 4.9,
    tags: ['Thiền', 'Developer', 'Focus'],
    gradient: 'from-emerald-500 via-green-500 to-teal-400',
    accentColor: '#10b981',
    chapters: [
      { id: 'mch1', title: 'Tại sao dev cần thiền?', startSec: 0, endSec: 100, emoji: '🧑‍💻', summary: 'Context switching, debugging frustration, imposter syndrome — tại sao dev là nhóm cần chánh niệm nhất.' },
      { id: 'mch2', title: 'Hít thở "Compile"', startSec: 100, endSec: 250, emoji: '🔄', summary: 'Kỹ thuật thở 4-4-4: hít vào = initialize, giữ = compile, thở ra = deploy. Reset tâm trí.' },
      { id: 'mch3', title: 'Body scan "Debug"', startSec: 250, endSec: 400, emoji: '🔍', summary: 'Quét cơ thể tìm "bugs" — điểm căng thẳng. Acknowledge rồi release, giống fix bug rồi deploy.' },
      { id: 'mch4', title: 'Visualization "Clean Code"', startSec: 400, endSec: 540, emoji: '✨', summary: 'Tưởng tượng tâm trí như codebase — dọn dẹp spaghetti code thành clean architecture.' },
    ],
    transcript: [
      { startSec: 0, endSec: 20, speaker: 'Host', text: 'Này dev! Bạn vừa debug 3 tiếng cho 1 cái bug do thiếu dấu chấm phẩy? Hay đang bị imposter syndrome sau code review? Tập này dành cho bạn.' },
      { startSec: 20, endSec: 50, speaker: 'Host', text: 'Developer là nghề có tỷ lệ burnout cao nhất — liên tục context switch giữa tasks, deadline pressure, và cái cảm giác "mình không đủ giỏi".' },
      { startSec: 50, endSec: 80, speaker: 'Host', text: 'Nghiên cứu từ Google cho thấy: dev thực hành chánh niệm 10 phút/ngày giảm 35% stress và tăng 20% bug detection rate.' },
      { startSec: 80, endSec: 100, speaker: 'Host', text: 'Không cần ngồi xếp bằng trên đỉnh núi. Bạn chỉ cần ghế, tai nghe, và 9 phút. Let\'s compile some peace of mind.' },
      { startSec: 100, endSec: 130, speaker: 'Host', text: 'Ngồi thoải mái. Tay đặt trên đùi hoặc bàn phím — tùy bạn. Nhắm mắt hoặc nhìn xuống. Bắt đầu với kỹ thuật "Compile Breathing".' },
      { startSec: 130, endSec: 170, speaker: 'Host', text: 'Hít vào 4 giây — initialize... Giữ 4 giây — compiling... Thở ra 4 giây — deploying... Lặp lại. Initialize... Compile... Deploy...' },
      { startSec: 170, endSec: 210, speaker: 'Host', text: 'Mỗi lần thở ra, hãy "deploy" một lo lắng ra khỏi tâm trí. Bug ở production? Deploy. Deadline ngày mai? Deploy. Code review sắp tới? Deploy ra ngoài.' },
      { startSec: 210, endSec: 250, speaker: 'Host', text: 'Tiếp tục 3 vòng nữa... Initialize... Compile... Deploy... Tuyệt vời. Bạn cảm thấy nhịp thở chậm lại, tâm trí bắt đầu clear.' },
      { startSec: 250, endSec: 290, speaker: 'Host', text: 'Bây giờ chuyển sang "Body Debug". Tưởng tượng bạn đang chạy debugger trên cơ thể. Bắt đầu từ đỉnh đầu — có bug nào không? Đau? Căng?' },
      { startSec: 290, endSec: 330, speaker: 'Host', text: 'Di chuyển xuống trán... mắt... hàm. Nhiều dev nghiến răng khi code mà không biết. Nếu tìm thấy bug — acknowledge, rồi release. Giống git stash.' },
      { startSec: 330, endSec: 370, speaker: 'Host', text: 'Vai... cánh tay... cổ tay — carpal tunnel alert! Nếu thấy căng, hãy thở vào vùng đó. Rồi thở ra — release tension. Bug fixed, moving on.' },
      { startSec: 370, endSec: 400, speaker: 'Host', text: 'Lưng dưới... chân... bàn chân chạm sàn. Scan hoàn tất. Zero critical bugs. Bạn đang ở trạng thái production-ready.' },
      { startSec: 400, endSec: 440, speaker: 'Host', text: 'Phần cuối — "Clean Code Visualization". Tưởng tượng tâm trí bạn như một codebase. Hiện tại có thể hơi spaghetti — thoughts chạy loạn, dependencies rối.' },
      { startSec: 440, endSec: 480, speaker: 'Host', text: 'Từ từ refactor. Mỗi thought = 1 function. Gom những thoughts liên quan vào 1 module. Xóa unused imports — những lo lắng không cần thiết.' },
      { startSec: 480, endSec: 510, speaker: 'Host', text: 'Tâm trí bạn giờ là clean architecture. Separation of concerns. Mỗi thứ ở đúng chỗ. Bạn có thể "navigate" dễ dàng đến bất kỳ thought nào.' },
      { startSec: 510, endSec: 540, speaker: 'Host', text: 'Từ từ mở mắt. Bạn vừa hoàn thành 9 phút thiền cho dev. Nhớ: mỗi ngày 1 lần, trước khi bắt đầu code. Your mind is now production-ready. Happy coding!' },
    ],
    aiSummary: 'Bài thiền 9 phút cho developer gồm 3 kỹ thuật: "Compile Breathing" (hít 4s-giữ 4s-thở 4s, deploy lo lắng), "Body Debug" (scan cơ thể tìm điểm căng thẳng, acknowledge & release), "Clean Code Visualization" (refactor tâm trí thành clean architecture). Dev thực hành 10 phút/ngày giảm 35% stress, tăng 20% bug detection.',
    keyInsights: [
      'Dev có tỷ lệ burnout cao nhất — cần chánh niệm hàng ngày',
      'Compile Breathing: hít 4s (init) → giữ 4s (compile) → thở 4s (deploy)',
      'Body Debug: scan cơ thể → acknowledge tension → release (git stash)',
      'Clean Code Visualization: refactor tâm trí = clean architecture',
      '10 phút thiền/ngày: giảm 35% stress, tăng 20% bug detection',
    ],
    quizzes: [
      { id: 'mq1', chapterId: 'mch2', question: 'Nhịp thở "Compile" là bao nhiêu giây?', options: ['3-3-3', '4-4-4', '4-7-8', '5-5-5'], correctIndex: 1, explanation: 'Nhịp 4-4-4: hít 4s (initialize) → giữ 4s (compile) → thở ra 4s (deploy). Đều đặn, dễ nhớ.' },
    ],
  },
];

/* ─── Helpers ─── */
const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

const formatDuration = (s: number) => {
  const m = Math.floor(s / 60);
  return `${m} phút`;
};

const STORAGE_KEY_BOOKMARKS = 'podcast_bookmarks';
const STORAGE_KEY_HISTORY = 'podcast_listen_history';
const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2];

/* ─── Waveform bars ─── */
const WAVE_COUNT = 60;
const WAVE_BARS = Array.from({ length: WAVE_COUNT }, (_, i) => {
  const seed = Math.sin(i * 0.8 + 1.5) * 0.5 + 0.5;
  return 6 + seed * 28;
});

/* ─── Main Component ─── */
export function PodcastPage() {
  const navigate = useNavigate();
  const { userStats } = useApp();

  // State
  const [selectedEpisode, setSelectedEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showAiSummary, setShowAiSummary] = useState(false);
  const [showChapters, setShowChapters] = useState(true);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [bookmarks, setBookmarks] = useState<BookmarkedMoment[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_BOOKMARKS) || '[]'); } catch { return []; }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sleepTimer, setSleepTimer] = useState<number | null>(null);
  const [sleepRemaining, setSleepRemaining] = useState<number | null>(null);
  const [showSleepPicker, setShowSleepPicker] = useState(false);
  const [listenHistory, setListenHistory] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY) || '{}'); } catch { return {}; }
  });
  const [showBookmarkInput, setShowBookmarkInput] = useState(false);
  const [bookmarkNote, setBookmarkNote] = useState('');
  const [activeTab, setActiveTab] = useState<'chapters' | 'transcript' | 'insights' | 'quiz'>('chapters');

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sleepRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  // Persist bookmarks
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(listenHistory));
  }, [listenHistory]);

  // Playback timer
  useEffect(() => {
    if (isPlaying && selectedEpisode) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(t => {
          const next = t + playbackSpeed;
          if (next >= selectedEpisode.durationSec) {
            setIsPlaying(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return selectedEpisode.durationSec;
          }
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, selectedEpisode, playbackSpeed]);

  // Sleep timer
  useEffect(() => {
    if (sleepTimer !== null && isPlaying) {
      setSleepRemaining(sleepTimer * 60);
      sleepRef.current = setInterval(() => {
        setSleepRemaining(r => {
          if (r === null || r <= 1) {
            setIsPlaying(false);
            setSleepTimer(null);
            if (sleepRef.current) clearInterval(sleepRef.current);
            return null;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => { if (sleepRef.current) clearInterval(sleepRef.current); };
  }, [sleepTimer]);

  // Save progress
  useEffect(() => {
    if (selectedEpisode && currentTime > 0) {
      setListenHistory(h => ({ ...h, [selectedEpisode.id]: currentTime }));
    }
  }, [currentTime, selectedEpisode]);

  // Auto-scroll transcript
  useEffect(() => {
    if (showTranscript && transcriptRef.current && selectedEpisode) {
      const activeEl = transcriptRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [currentTime, showTranscript, selectedEpisode]);

  const currentChapter = useMemo(() => {
    if (!selectedEpisode) return null;
    return selectedEpisode.chapters.find(ch => currentTime >= ch.startSec && currentTime < ch.endSec) || null;
  }, [currentTime, selectedEpisode]);

  const progress = selectedEpisode ? (currentTime / selectedEpisode.durationSec) * 100 : 0;
  const currentBar = Math.floor((progress / 100) * WAVE_COUNT);

  const filteredEpisodes = useMemo(() => {
    let eps = PODCAST_EPISODES;
    if (selectedCategory) eps = eps.filter(e => e.categoryId === selectedCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      eps = eps.filter(e => e.title.toLowerCase().includes(q) || e.tags.some(t => t.toLowerCase().includes(q)));
    }
    return eps;
  }, [selectedCategory, searchQuery]);

  const episodeBookmarks = useMemo(() => {
    if (!selectedEpisode) return [];
    return bookmarks.filter(b => b.episodeId === selectedEpisode.id).sort((a, b) => a.timeSec - b.timeSec);
  }, [bookmarks, selectedEpisode]);

  const addBookmark = useCallback(() => {
    if (!selectedEpisode) return;
    setBookmarks(prev => [...prev, {
      episodeId: selectedEpisode.id,
      timeSec: Math.floor(currentTime),
      note: bookmarkNote || `Bookmark tại ${formatTime(currentTime)}`,
      createdAt: new Date().toISOString(),
    }]);
    setBookmarkNote('');
    setShowBookmarkInput(false);
  }, [selectedEpisode, currentTime, bookmarkNote]);

  const removeBookmark = useCallback((idx: number) => {
    setBookmarks(prev => prev.filter((_, i) => i !== idx));
  }, []);

  const seekTo = (sec: number) => {
    setCurrentTime(Math.max(0, Math.min(selectedEpisode?.durationSec || 0, sec)));
  };

  const skip = (delta: number) => {
    if (selectedEpisode) seekTo(currentTime + delta);
  };

  const handleQuizAnswer = (quizId: string, answerIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [quizId]: answerIndex }));
  };

  const openEpisode = (ep: PodcastEpisode) => {
    setSelectedEpisode(ep);
    const saved = listenHistory[ep.id];
    setCurrentTime(saved && saved < ep.durationSec ? saved : 0);
    setIsPlaying(false);
    setActiveTab('chapters');
    setShowQuiz(false);
  };

  const categoryFilters = [
    { id: null, label: 'Tất cả', emoji: '🎙️' },
    { id: 'productivity', label: 'Năng suất', emoji: '🎯' },
    { id: 'communication', label: 'Giao tiếp', emoji: '💬' },
    { id: 'design', label: 'Sáng tạo', emoji: '🎨' },
    { id: 'mindfulness', label: 'Chánh niệm', emoji: '🧘' },
  ];

  /* ─── Episode List View ─── */
  if (!selectedEpisode) {
    return (
      <div className="min-h-screen bg-[#f5f9fd] pb-6">
        {/* Hero Header */}
        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #004e8c 0%, #0066b3 40%, #0080d4 70%, #38bdf8 100%)',
            }}
          />
          {/* Decorative orbs */}
          <div className="absolute top-8 right-[-20px] w-40 h-40 rounded-full opacity-10 bg-white" />
          <div className="absolute bottom-[-20px] left-[-10px] w-28 h-28 rounded-full opacity-8 bg-white" />
          <div className="absolute top-20 left-1/2 w-20 h-20 rounded-full opacity-5 bg-white" />

          <div className="relative z-10 px-5 pt-14 pb-8">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-5 active:scale-90 transition-transform"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                <Mic2 size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-white text-xl tracking-tight">Podcast</h1>
                <p className="text-white/60 text-xs mt-0.5">Học mọi lúc, mọi nơi</p>
              </div>
            </div>

            <p className="text-white/70 text-[13px] leading-relaxed max-w-[300px]">
              Kiến thức chọn lọc, host chuyên nghiệp, AI tóm tắt thông minh. Nghe 10 phút, học cả đời.
            </p>

            {/* Stats row */}
            <div className="flex gap-4 mt-5">
              {[
                { label: 'Episodes', value: PODCAST_EPISODES.length, icon: '🎙️' },
                { label: 'Đã nghe', value: Object.keys(listenHistory).length, icon: '🎧' },
                { label: 'Bookmarks', value: bookmarks.length, icon: '🔖' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-2xl px-3.5 py-2">
                  <span className="text-base">{stat.icon}</span>
                  <div>
                    <p className="text-white text-sm">{stat.value}</p>
                    <p className="text-white/50 text-[9px]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-5 -mt-3 relative z-20">
          <div className="bg-white rounded-2xl shadow-lg shadow-black/[0.04] border border-gray-100 flex items-center gap-2.5 px-4 py-3">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Tìm podcast..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="px-5 mt-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {categoryFilters.map(cf => (
              <button
                key={cf.id || 'all'}
                onClick={() => setSelectedCategory(cf.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs whitespace-nowrap transition-all ${
                  selectedCategory === cf.id
                    ? 'bg-[#0066b3] text-white shadow-md shadow-[#0066b3]/20'
                    : 'bg-white text-gray-600 border border-gray-100'
                }`}
              >
                <span>{cf.emoji}</span> {cf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Episode Cards */}
        <div className="px-5 mt-5 space-y-4">
          {filteredEpisodes.map((ep, idx) => {
            const listened = listenHistory[ep.id];
            const listenedPct = listened ? Math.min((listened / ep.durationSec) * 100, 100) : 0;

            return (
              <motion.div
                key={ep.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => openEpisode(ep)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 active:scale-[0.98] transition-transform cursor-pointer"
              >
                {/* Cover image */}
                <div className="relative h-40 overflow-hidden">
                  <ImageWithFallback
                    src={ep.coverImage}
                    alt={ep.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-white/20 backdrop-blur-md text-white text-[10px] flex items-center gap-1">
                    <span>{ep.categoryEmoji}</span> {ep.categoryLabel}
                  </div>

                  {/* Duration */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-black/30 backdrop-blur-md text-white text-[10px] flex items-center gap-1">
                    <Clock size={10} /> {formatDuration(ep.durationSec)}
                  </div>

                  {/* Play button overlay */}
                  <div className="absolute bottom-3 right-3">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-lg bg-gradient-to-br ${ep.gradient}`}
                    >
                      <Play size={18} className="ml-0.5" fill="white" />
                    </div>
                  </div>

                  {/* Progress bar if listened */}
                  {listenedPct > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full rounded-r-full" style={{ width: `${listenedPct}%`, background: ep.accentColor }} />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-[15px] text-gray-800 mb-1 line-clamp-1">{ep.title}</h3>
                  <p className="text-[11px] text-gray-500 line-clamp-2 mb-3">{ep.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br flex items-center justify-center text-[10px] text-white" style={{ background: ep.accentColor }}>
                        {ep.host[0]}
                      </div>
                      <span className="text-[11px] text-gray-500">{ep.host}</span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-gray-400">
                      <span className="flex items-center gap-0.5"><Headphones size={10} /> {ep.listens.toLocaleString()}</span>
                      <span className="flex items-center gap-0.5"><Star size={10} fill="#f59e0b" className="text-amber-400" /> {ep.rating}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1.5 mt-3 flex-wrap">
                    {ep.tags.map(tag => (
                      <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full bg-gray-50 text-gray-500 border border-gray-100">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredEpisodes.length === 0 && (
            <div className="text-center py-16">
              <span className="text-4xl mb-3 block">🔍</span>
              <p className="text-gray-400 text-sm">Không tìm thấy podcast phù hợp</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ─── Player View ─── */
  const ep = selectedEpisode;

  return (
    <div className="min-h-screen bg-[#f5f9fd] flex flex-col">
      {/* Immersive Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={ep.coverImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80" />
          <div className="absolute inset-0 backdrop-blur-2xl" style={{ background: `linear-gradient(180deg, ${ep.accentColor}40 0%, ${ep.accentColor}10 100%)` }} />
        </div>

        <div className="relative z-10 px-5 pt-14 pb-6">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => { setSelectedEpisode(null); setIsPlaying(false); }}
              className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setShowSleepPicker(!showSleepPicker)}
                className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center"
              >
                <Moon size={16} className={sleepTimer ? 'text-amber-300' : 'text-white/70'} />
              </button>
              <button
                onClick={() => setShowBookmarkInput(!showBookmarkInput)}
                className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center"
              >
                <Bookmark size={16} className={episodeBookmarks.length > 0 ? 'text-amber-300' : 'text-white/70'} />
              </button>
            </div>
          </div>

          {/* Episode info */}
          <div className="flex gap-4 items-start">
            <motion.div
              className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl flex-shrink-0"
              animate={isPlaying ? { scale: [1, 1.03, 1] } : {}}
              transition={isPlaying ? { duration: 3, repeat: Infinity } : {}}
            >
              <ImageWithFallback src={ep.coverImage} alt={ep.title} className="w-full h-full object-cover" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-xs">{ep.categoryEmoji}</span>
                <span className="text-white/50 text-[10px]">{ep.categoryLabel}</span>
              </div>
              <h2 className="text-white text-base line-clamp-2 mb-1">{ep.title}</h2>
              <p className="text-white/50 text-[11px]">
                {ep.host} · {formatDuration(ep.durationSec)}
              </p>
            </div>
          </div>

          {/* Current chapter indicator */}
          {currentChapter && (
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-2xl px-3.5 py-2.5"
            >
              <span className="text-base">{currentChapter.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white/90 text-[11px]">{currentChapter.title}</p>
                <p className="text-white/40 text-[9px]">
                  {formatTime(currentChapter.startSec)} - {formatTime(currentChapter.endSec)}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Sleep timer picker */}
      <AnimatePresence>
        {showSleepPicker && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100"
          >
            <div className="px-5 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600 flex items-center gap-1.5"><Moon size={12} /> Hẹn giờ tắt</span>
                {sleepRemaining && (
                  <span className="text-[10px] text-indigo-500">{Math.floor(sleepRemaining / 60)}:{(sleepRemaining % 60).toString().padStart(2, '0')} còn lại</span>
                )}
              </div>
              <div className="flex gap-2">
                {[5, 10, 15, 30, 60].map(mins => (
                  <button
                    key={mins}
                    onClick={() => { setSleepTimer(mins); setShowSleepPicker(false); }}
                    className={`px-3 py-1.5 rounded-xl text-[11px] transition-all ${
                      sleepTimer === mins
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white text-gray-600 border border-gray-200'
                    }`}
                  >
                    {mins}p
                  </button>
                ))}
                {sleepTimer && (
                  <button
                    onClick={() => { setSleepTimer(null); setSleepRemaining(null); setShowSleepPicker(false); }}
                    className="px-3 py-1.5 rounded-xl text-[11px] bg-red-50 text-red-500 border border-red-100"
                  >
                    Tắt
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bookmark input */}
      <AnimatePresence>
        {showBookmarkInput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100"
          >
            <div className="px-5 py-3">
              <p className="text-[11px] text-gray-500 mb-2 flex items-center gap-1">
                <Bookmark size={11} /> Bookmark tại {formatTime(currentTime)}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ghi chú (tùy chọn)..."
                  value={bookmarkNote}
                  onChange={e => setBookmarkNote(e.target.value)}
                  className="flex-1 bg-white rounded-xl px-3 py-2 text-xs text-gray-700 border border-amber-200 outline-none focus:border-amber-400"
                />
                <button
                  onClick={addBookmark}
                  className="px-4 py-2 rounded-xl text-xs text-white"
                  style={{ background: ep.accentColor }}
                >
                  Lưu
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Player Controls */}
      <div className="px-5 pt-5 pb-3 bg-white border-b border-gray-100">
        {/* Waveform */}
        <div className="flex items-end justify-center gap-[2px] h-10 mb-3 px-1">
          {WAVE_BARS.map((height, i) => {
            const isPast = i <= currentBar;
            const isCurrent = i === currentBar;
            const isBookmarked = episodeBookmarks.some(b => {
              const bBar = Math.floor((b.timeSec / ep.durationSec) * WAVE_COUNT);
              return bBar === i;
            });
            return (
              <div
                key={i}
                className="rounded-full cursor-pointer flex-1 min-w-[2px] max-w-[4px] transition-colors duration-150 relative"
                style={{
                  height: isPlaying && isCurrent ? height * 1.2 : height,
                  background: isBookmarked ? '#f59e0b' : isPast ? ep.accentColor : `${ep.accentColor}18`,
                  opacity: isPast ? (isCurrent ? 1 : 0.7) : 0.35,
                  transition: 'height 0.2s, background 0.15s',
                }}
                onClick={() => seekTo(Math.floor((i / WAVE_COUNT) * ep.durationSec))}
              />
            );
          })}
        </div>

        {/* Time */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] text-gray-500">{formatTime(currentTime)}</span>
          <span className="text-[11px] text-gray-400">{formatTime(ep.durationSec)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5">
          <button onClick={() => skip(-15)} className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center active:scale-90 transition-transform relative">
            <SkipBack size={16} className="text-gray-500" />
            <span className="absolute -bottom-0.5 text-[7px] text-gray-400">15s</span>
          </button>

          <motion.button
            onClick={() => setIsPlaying(p => !p)}
            className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl text-white active:scale-90 transition-transform"
            style={{ background: `linear-gradient(135deg, ${ep.accentColor}, ${ep.accentColor}cc)`, boxShadow: `0 8px 32px ${ep.accentColor}40` }}
            whileTap={{ scale: 0.88 }}
          >
            {isPlaying ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
          </motion.button>

          <button onClick={() => skip(30)} className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center active:scale-90 transition-transform relative">
            <SkipForward size={16} className="text-gray-500" />
            <span className="absolute -bottom-0.5 text-[7px] text-gray-400">30s</span>
          </button>
        </div>

        {/* Speed + extras */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {SPEED_OPTIONS.map(sp => (
            <button
              key={sp}
              onClick={() => setPlaybackSpeed(sp)}
              className={`text-[10px] px-2.5 py-1 rounded-full border transition-all ${
                playbackSpeed === sp
                  ? 'text-white border-transparent'
                  : 'text-gray-400 border-gray-200 bg-gray-50'
              }`}
              style={playbackSpeed === sp ? { background: ep.accentColor, borderColor: ep.accentColor } : {}}
            >
              {sp}x
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-3 pb-2 bg-white">
        <div className="flex gap-1 bg-gray-100 rounded-2xl p-1">
          {([
            { key: 'chapters' as const, label: 'Chapters', icon: <ListMusic size={12} /> },
            { key: 'transcript' as const, label: 'Transcript', icon: <MessageCircle size={12} /> },
            { key: 'insights' as const, label: 'AI Insights', icon: <Sparkles size={12} /> },
            { key: 'quiz' as const, label: 'Quiz', icon: <Brain size={12} /> },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-[11px] transition-all ${
                activeTab === tab.key
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Chapters */}
        {activeTab === 'chapters' && (
          <div className="px-5 py-4 space-y-2">
            {ep.chapters.map((ch, i) => {
              const isActive = currentChapter?.id === ch.id;
              const isPast = currentTime >= ch.endSec;
              return (
                <motion.button
                  key={ch.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => seekTo(ch.startSec)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                    isActive
                      ? 'border-transparent shadow-md'
                      : isPast
                        ? 'bg-gray-50/50 border-gray-100'
                        : 'bg-white border-gray-100'
                  }`}
                  style={isActive ? { background: `${ep.accentColor}08`, borderColor: `${ep.accentColor}30` } : {}}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base ${
                        isPast ? 'bg-green-50' : ''
                      }`}
                      style={isActive ? { background: `${ep.accentColor}15` } : isPast ? {} : { background: '#f3f4f6' }}
                    >
                      {isPast ? <CheckCircle2 size={16} className="text-green-500" /> : <span>{ch.emoji}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-[13px] ${isActive ? '' : 'text-gray-700'}`} style={isActive ? { color: ep.accentColor } : {}}>
                          {ch.title}
                        </h4>
                        {isActive && (
                          <div className="flex gap-0.5">
                            <div className="w-1 h-1 rounded-full animate-pulse" style={{ background: ep.accentColor }} />
                            <div className="w-1 h-1 rounded-full animate-pulse" style={{ background: ep.accentColor, animationDelay: '0.2s' }} />
                            <div className="w-1 h-1 rounded-full animate-pulse" style={{ background: ep.accentColor, animationDelay: '0.4s' }} />
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400 mt-0.5">{formatTime(ch.startSec)} - {formatTime(ch.endSec)}</p>
                      <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{ch.summary}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* Bookmarks */}
            {episodeBookmarks.length > 0 && (
              <div className="mt-4">
                <h4 className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
                  <Bookmark size={12} /> Bookmarks ({episodeBookmarks.length})
                </h4>
                <div className="space-y-1.5">
                  {episodeBookmarks.map((bm, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-100 cursor-pointer"
                      onClick={() => seekTo(bm.timeSec)}
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <BookmarkCheck size={12} className="text-amber-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-gray-700 truncate">{bm.note}</p>
                        <p className="text-[9px] text-amber-500">{formatTime(bm.timeSec)}</p>
                      </div>
                      <button
                        onClick={e => { e.stopPropagation(); removeBookmark(i); }}
                        className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-300 hover:text-red-400"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Transcript */}
        {activeTab === 'transcript' && (
          <div ref={transcriptRef} className="px-5 py-4 space-y-1">
            {ep.transcript.map((seg, i) => {
              const isActive = currentTime >= seg.startSec && currentTime < seg.endSec;
              return (
                <div
                  key={i}
                  data-active={isActive}
                  onClick={() => seekTo(seg.startSec)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    isActive
                      ? 'shadow-sm'
                      : 'hover:bg-gray-50'
                  }`}
                  style={isActive ? { background: `${ep.accentColor}08`, borderLeft: `3px solid ${ep.accentColor}` } : {}}
                >
                  <div className="flex items-start gap-2.5">
                    <span className={`text-[9px] mt-0.5 px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                      isActive ? 'text-white' : 'text-gray-400 bg-gray-100'
                    }`} style={isActive ? { background: ep.accentColor } : {}}>
                      {formatTime(seg.startSec)}
                    </span>
                    <p className={`text-[12px] leading-relaxed ${isActive ? 'text-gray-800' : 'text-gray-500'}`}>
                      {seg.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* AI Insights */}
        {activeTab === 'insights' && (
          <div className="px-5 py-4 space-y-4">
            {/* AI Summary */}
            <div className="bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 rounded-2xl p-4 border border-violet-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div>
                  <h4 className="text-[13px] text-gray-800">AI Tóm tắt</h4>
                  <p className="text-[9px] text-violet-400">Tạo bởi AI từ nội dung podcast</p>
                </div>
              </div>
              <p className="text-[12px] text-gray-600 leading-relaxed">{ep.aiSummary}</p>
            </div>

            {/* Key Insights */}
            <div>
              <h4 className="text-xs text-gray-600 mb-2.5 flex items-center gap-1.5">
                <Lightbulb size={13} className="text-amber-500" /> Key Insights ({ep.keyInsights.length})
              </h4>
              <div className="space-y-2">
                {ep.keyInsights.map((insight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-gray-100"
                  >
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[10px] text-white mt-0.5"
                      style={{ background: ep.accentColor }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-[12px] text-gray-600 leading-relaxed">{insight}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Chapter summaries */}
            <div>
              <h4 className="text-xs text-gray-600 mb-2.5 flex items-center gap-1.5">
                <Target size={13} className="text-blue-500" /> Chapter Summaries
              </h4>
              <div className="space-y-2">
                {ep.chapters.map((ch, i) => (
                  <div
                    key={ch.id}
                    className="p-3 rounded-2xl bg-white border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform"
                    onClick={() => seekTo(ch.startSec)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{ch.emoji}</span>
                      <h5 className="text-[12px] text-gray-700">{ch.title}</h5>
                      <span className="text-[9px] text-gray-400 ml-auto">{formatTime(ch.startSec)}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 leading-relaxed">{ch.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quiz */}
        {activeTab === 'quiz' && (
          <div className="px-5 py-4 space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
              <div className="flex items-center gap-2 mb-1">
                <Brain size={16} className="text-blue-500" />
                <h4 className="text-[13px] text-gray-800">Kiểm tra hiểu biết</h4>
              </div>
              <p className="text-[11px] text-gray-500">Trả lời các câu hỏi để kiểm tra xem bạn đã nắm được những gì từ podcast.</p>
            </div>

            {ep.quizzes.map((quiz, qi) => {
              const userAnswer = quizAnswers[quiz.id];
              const isAnswered = userAnswer !== undefined;
              const isCorrect = userAnswer === quiz.correctIndex;

              return (
                <motion.div
                  key={quiz.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: qi * 0.1 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-start gap-2 mb-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-[11px] text-white"
                      style={{ background: ep.accentColor }}
                    >
                      {qi + 1}
                    </div>
                    <p className="text-[13px] text-gray-700 leading-relaxed">{quiz.question}</p>
                  </div>

                  <div className="space-y-2 mb-3">
                    {quiz.options.map((opt, oi) => {
                      let optStyle = 'bg-gray-50 border-gray-200 text-gray-600';
                      if (isAnswered) {
                        if (oi === quiz.correctIndex) optStyle = 'bg-green-50 border-green-300 text-green-700';
                        else if (oi === userAnswer && !isCorrect) optStyle = 'bg-red-50 border-red-300 text-red-600';
                        else optStyle = 'bg-gray-50 border-gray-100 text-gray-400';
                      }

                      return (
                        <button
                          key={oi}
                          onClick={() => !isAnswered && handleQuizAnswer(quiz.id, oi)}
                          disabled={isAnswered}
                          className={`w-full text-left p-3 rounded-xl border text-[12px] transition-all ${optStyle}`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] flex-shrink-0">
                              {isAnswered && oi === quiz.correctIndex ? '✓' : isAnswered && oi === userAnswer ? '✗' : String.fromCharCode(65 + oi)}
                            </span>
                            {opt}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className={`p-3 rounded-xl text-[11px] leading-relaxed ${
                        isCorrect ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        {isCorrect ? <CheckCircle2 size={13} className="flex-shrink-0 mt-0.5" /> : <AlertCircle size={13} className="flex-shrink-0 mt-0.5" />}
                        <span>{quiz.explanation}</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}

            {/* Quiz score */}
            {Object.keys(quizAnswers).length === ep.quizzes.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 rounded-2xl p-5 border border-amber-100 text-center"
              >
                <span className="text-3xl mb-2 block">
                  {ep.quizzes.every(q => quizAnswers[q.id] === q.correctIndex) ? '🎉' : '💪'}
                </span>
                <h4 className="text-[15px] text-gray-800 mb-1">
                  {ep.quizzes.filter(q => quizAnswers[q.id] === q.correctIndex).length}/{ep.quizzes.length} câu đúng
                </h4>
                <p className="text-[11px] text-gray-500">
                  {ep.quizzes.every(q => quizAnswers[q.id] === q.correctIndex)
                    ? 'Xuất sắc! Bạn đã nắm vững nội dung!'
                    : 'Hãy nghe lại phần chưa chắc và thử lại nhé!'}
                </p>
                <button
                  onClick={() => setQuizAnswers({})}
                  className="mt-3 px-4 py-2 rounded-xl text-[11px] text-white"
                  style={{ background: ep.accentColor }}
                >
                  Làm lại
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Bottom safe area */}
      <div className="h-4" />
    </div>
  );
}
