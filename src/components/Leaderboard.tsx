import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, ArrowLeft } from 'lucide-react';
import { Player } from '../types';
import { getMockLeaderboard } from '../data/quiz';

interface LeaderboardProps {
  currentPlayer: Player | null;
  onBack: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ currentPlayer, onBack }) => {
  let allPlayers = getMockLeaderboard();
  
  if (currentPlayer && currentPlayer.score > 0) {
    // Only add if not already in list (simple check by ID)
    if (!allPlayers.find(p => p.studentId === currentPlayer.studentId)) {
      allPlayers.push(currentPlayer);
    } else {
      // Update score if higher
      const existing = allPlayers.find(p => p.studentId === currentPlayer.studentId);
      if (existing && currentPlayer.score > existing.score) {
        existing.score = currentPlayer.score;
      }
    }
  }

  // Sort descending
  allPlayers.sort((a, b) => b.score - a.score);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg w-full mx-auto overflow-hidden vibrant-card"
    >
      <div className="bg-blue-900 p-6 text-center relative">
        <button 
          onClick={onBack}
          className="absolute left-6 top-6 text-blue-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <Trophy className="w-12 h-12 mx-auto text-orange-400 mb-2" />
        <h2 className="text-2xl font-black text-white">Bảng Xếp Hạng</h2>
        <p className="text-blue-200 text-sm mt-1">Top người chơi xuất sắc nhất</p>
      </div>

      <div className="p-2">
        {allPlayers.map((p, index) => {
          const isMe = p.studentId === currentPlayer?.studentId;
          return (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={p.studentId}
              className={`flex items-center gap-4 p-4 rounded-2xl mb-2 ${isMe ? 'bg-blue-50 border border-blue-200' : index === 0 ? 'bg-yellow-50 border-2 border-yellow-200' : index === 1 ? 'bg-slate-50 border border-slate-200' : index === 2 ? 'bg-orange-50 border border-orange-100' : 'hover:bg-gray-50'}`}
            >
              <div className="w-10 text-center font-black text-xl">
                {index === 0 ? <Medal className="w-8 h-8 text-yellow-500 mx-auto" /> :
                 index === 1 ? <Medal className="w-8 h-8 text-gray-400 mx-auto" /> :
                 index === 2 ? <Medal className="w-8 h-8 text-amber-700 mx-auto" /> :
                 <span className="text-gray-400">#{index + 1}</span>}
              </div>
              
              <div className="flex-1">
                <h4 className={`font-bold text-lg ${isMe ? 'text-orange-600' : 'text-gray-800'}`}>
                  {p.name} {isMe && <span className="text-xs bg-orange-500 text-white px-2 py-1 rounded-full ml-2">Bạn</span>}
                </h4>
                <p className="text-xs text-gray-500 font-mono">{p.studentId}</p>
              </div>

              <div className="text-right">
                <span className="font-black text-2xl text-blue-900">{p.score}</span>
                <span className="text-xs text-gray-500 block">điểm</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
