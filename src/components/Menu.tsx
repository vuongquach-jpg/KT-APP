import React from 'react';
import { motion } from 'motion/react';
import { Play, Trophy, Users, Share2 } from 'lucide-react';
import { Player } from '../types';

interface MenuProps {
  player: Player;
  onStartGame: () => void;
  onViewLeaderboard: () => void;
  onChallengeFriends: () => void;
}

export const Menu: React.FC<MenuProps> = ({ player, onStartGame, onViewLeaderboard, onChallengeFriends }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-lg w-full mx-auto p-8 text-center vibrant-card"
    >
      <img src="https://kdi.edu.vn/wp-content/uploads/2025/01/KDI-logo.png" alt="KDI Education" className="h-12 object-contain mx-auto mb-6" />
      
      <h2 className="text-3xl font-black text-blue-900 mb-2">
        Xin chào, {player.name}!
      </h2>
      <p className="text-gray-500 mb-8 font-medium">Mã số: {player.studentId}</p>

      <div className="space-y-4">
        <button
          onClick={onStartGame}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 btn-vibrant text-lg"
        >
          <Play className="w-6 h-6 fill-current" />
          Bắt Đầu Thử Thách
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onViewLeaderboard}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 rounded-xl flex flex-col items-center justify-center gap-2 btn-vibrant"
          >
            <Trophy className="w-6 h-6" />
            Bảng Xếp Hạng
          </button>

          <button
            onClick={onChallengeFriends}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl flex flex-col items-center justify-center gap-2 btn-vibrant"
          >
            <Users className="w-6 h-6" />
            Thách Đấu Bạn Bè
          </button>
        </div>
      </div>
    </motion.div>
  );
};
