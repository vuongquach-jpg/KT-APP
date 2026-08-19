import { Question } from '../types';

export const quizData: Record<number, { title: string; description: string; questions: Question[] }> = {
  1: {
    title: 'Phần 1: Khởi động',
    description: 'Trắc nghiệm kiến thức đa dạng.',
    questions: [
      {
        id: 'q1-1',
        type: 'multiple_choice',
        text: 'AI là viết tắt của từ gì trong tiếng Anh?',
        options: ['Artificial Intelligence', 'Automatic Information', 'Advanced Internet', 'Automated Interface'],
        correctAnswer: 'Artificial Intelligence',
        explanation: 'AI là viết tắt của Artificial Intelligence, nghĩa là Trí tuệ nhân tạo.'
      },
      {
        id: 'q1-2',
        type: 'multiple_choice',
        text: 'Đâu là một ứng dụng phổ biến của AI hiện nay?',
        options: ['Trợ lý ảo (Siri, Google Assistant)', 'Bếp ga', 'Quạt điện cơ', 'Bàn phím máy tính'],
        correctAnswer: 'Trợ lý ảo (Siri, Google Assistant)',
        explanation: 'Trợ lý ảo sử dụng AI để hiểu và phản hồi ngôn ngữ tự nhiên của con người.'
      },
      {
        id: 'q1-3',
        type: 'multiple_choice',
        text: 'KDI Education nổi bật với chương trình giáo dục nào?',
        options: ['Giáo dục STEM', 'Dạy nấu ăn', 'Đào tạo lái xe', 'Dạy bơi lội'],
        correctAnswer: 'Giáo dục STEM',
        explanation: 'KDI Education là đơn vị tiên phong trong giáo dục STEM (Khoa học, Công nghệ, Kỹ thuật, Toán học) và Đổi mới sáng tạo.'
      }
    ]
  },
  2: {
    title: 'Phần 2: Tăng tốc',
    description: 'Phản xạ nhanh với câu hỏi Đúng/Sai. Hãy quyết định thật nhanh!',
    questions: [
      {
        id: 'q2-1',
        type: 'true_false',
        text: 'AI có thể tự suy nghĩ và có cảm xúc giống như con người.',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Hiện tại, AI chỉ mô phỏng tư duy con người dựa trên dữ liệu và thuật toán, không có cảm xúc hay ý thức.'
      },
      {
        id: 'q2-2',
        type: 'true_false',
        text: 'KDI Innovation Space là không gian sáng chế dành cho học sinh.',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'KDI Innovation Space là phòng lab chuẩn quốc tế giúp học sinh hiện thực hóa ý tưởng STEM.'
      },
      {
        id: 'q2-3',
        type: 'true_false',
        text: 'Máy học (Machine Learning) là một tập con của Trí tuệ nhân tạo (AI).',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Machine Learning là phương pháp để AI tự học từ dữ liệu mà không cần lập trình rõ ràng cho mọi tình huống.'
      }
    ]
  },
  3: {
    title: 'Phần 3: Về đích',
    description: 'Điền từ còn thiếu vào chỗ trống. Thử thách tư duy logic!',
    questions: [
      {
        id: 'q3-1',
        type: 'fill_in_blank',
        text: 'STEM là viết tắt của Science, Technology, ________, và Mathematics.',
        correctAnswer: 'Engineering',
        explanation: 'E trong STEM là Engineering (Kỹ thuật).'
      },
      {
        id: 'q3-2',
        type: 'fill_in_blank',
        text: 'ChatGPT là một mô hình ngôn ngữ lớn được phát triển bởi công ty ________.',
        correctAnswer: 'OpenAI',
        explanation: 'OpenAI là công ty nghiên cứu AI đã phát triển ra ChatGPT.'
      }
    ]
  }
};

export const getMockLeaderboard = () => [
  { name: 'Nguyễn Văn A', studentId: 'KDI-001', score: 800 },
  { name: 'Trần Thị B', studentId: 'KDI-012', score: 750 },
  { name: 'Lê Hoàng C', studentId: 'KDI-045', score: 700 },
  { name: 'Phạm Minh D', studentId: 'KDI-088', score: 650 },
  { name: 'Vũ Hải E', studentId: 'KDI-102', score: 600 },
];
