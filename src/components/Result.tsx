import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, Share2, Home, ListOrdered } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Player } from '../types';
import { playLevelUpSound } from '../utils/audio';

interface ResultProps {
  player: Player;
  onHome: () => void;
  onLeaderboard: () => void;
}

export const Result: React.FC<ResultProps> = ({ player, onHome, onLeaderboard }) => {
  useEffect(() => {
    // Fire confetti!
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#F7941D', '#1B4F9C']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#F7941D', '#1B4F9C']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
    playLevelUpSound();
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'KDI AI Challenge',
        text: `Tôi vừa đạt được ${player.score} điểm trong thử thách KDI AI Challenge! Cùng thử sức nhé!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Đã sao chép thành tích! Tôi đạt ${player.score} điểm tại KDI AI Challenge!`);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md w-full mx-auto p-8 text-center vibrant-card"
    >
      <Trophy className="w-24 h-24 mx-auto text-orange-500 mb-6 drop-shadow-lg" />
      
      <h2 className="text-3xl font-black text-blue-900 mb-2">
        Tuyệt Vời!
      </h2>
      <p className="text-gray-600 mb-6 font-medium">
        Bạn đã hoàn thành xuất sắc các thử thách
      </p>

      <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-100">
        <p className="text-sm text-blue-800 uppercase font-bold tracking-wider mb-2">Tổng Điểm</p>
        <p className="text-6xl font-black text-orange-500">{player.score}</p>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleShare}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 btn-vibrant"
        >
          <Share2 className="w-5 h-5" />
          Chia Sẻ Thành Tích
        </button>
        
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onLeaderboard}
            className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 btn-vibrant"
          >
            <ListOrdered className="w-4 h-4" />
            Xếp Hạng
          </button>
          
          <button
            onClick={onHome}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 btn-vibrant"
          >
            <Home className="w-4 h-4" />
            Trang Chủ
          </button>
        </div>
      </div>
    </motion.div>
  );
};
