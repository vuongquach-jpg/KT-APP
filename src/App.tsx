import React, { useState } from 'react';
import { Login } from './components/Login';
import { Menu } from './components/Menu';
import { Game } from './components/Game';
import { Result } from './components/Result';
import { Leaderboard } from './components/Leaderboard';
import { Player } from './types';

export default function App() {
  const [status, setStatus] = useState<'login' | 'menu' | 'playing' | 'result' | 'leaderboard'>('login');
  const [player, setPlayer] = useState<Player | null>(null);

  const handleLogin = (newPlayer: Player) => {
    setPlayer(newPlayer);
    setStatus('menu');
  };

  const handleFinishGame = (finalScore: number) => {
    if (player) {
      setPlayer({ ...player, score: finalScore });
    }
    setStatus('result');
  };

  const handleChallengeFriends = () => {
    if (navigator.share) {
      navigator.share({
        title: 'KDI AI Challenge',
        text: `Thử thách AI cùng KDI Education! Đăng nhập và vượt qua điểm số của tôi nào!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert('Hãy chia sẻ đường link này cho bạn bè nhé: ' + window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] font-sans flex items-center justify-center p-4">

      <div className="relative z-10 w-full max-w-4xl">
        {status === 'login' && (
          <Login onLogin={handleLogin} />
        )}
        
        {status === 'menu' && player && (
          <Menu 
            player={player} 
            onStartGame={() => setStatus('playing')} 
            onViewLeaderboard={() => setStatus('leaderboard')}
            onChallengeFriends={handleChallengeFriends}
          />
        )}

        {status === 'playing' && player && (
          <Game onFinish={handleFinishGame} />
        )}

        {status === 'result' && player && (
          <Result 
            player={player} 
            onHome={() => setStatus('menu')} 
            onLeaderboard={() => setStatus('leaderboard')} 
          />
        )}

        {status === 'leaderboard' && (
          <Leaderboard 
            currentPlayer={player} 
            onBack={() => setStatus(player ? 'menu' : 'login')} 
          />
        )}
      </div>
    </div>
  );
}
