import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { Player } from '../types';

interface LoginProps {
  onLogin: (player: Player) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !studentId.trim()) {
      setError('Vui lòng nhập đầy đủ Tên và Mã số thứ tự!');
      return;
    }
    onLogin({ name: name.trim(), studentId: studentId.trim(), score: 0 });
  };

  return (
    <div className="max-w-md w-full mx-auto p-8 vibrant-card bg-white relative z-50">
      <div className="flex justify-center mb-6">
        <img src="https://kdi.edu.vn/wp-content/uploads/2025/01/KDI-logo.png" alt="KDI Education" className="h-16 object-contain" />
      </div>
      
      <h2 className="text-2xl font-bold text-center text-blue-900 mb-2">
        KDI AI Challenge
      </h2>
      <p className="text-center text-gray-500 mb-8">
        Học tập chủ động - Nhận phản hồi tức thì
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col text-left">
          <label htmlFor="name-input" className="text-sm font-bold text-blue-900 mb-2">
            Họ và tên
          </label>
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 text-black font-semibold rounded-xl border-2 border-blue-200 focus:bg-white focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
            placeholder="Nhập tên của bạn..."
            autoComplete="off"
            autoFocus
          />
        </div>
        
        <div className="flex flex-col text-left">
          <label htmlFor="student-id-input" className="text-sm font-bold text-blue-900 mb-2">
            Mã số thứ tự (Student ID)
          </label>
          <input
            id="student-id-input"
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 text-black font-semibold rounded-xl border-2 border-blue-200 focus:bg-white focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 outline-none transition-all"
            placeholder="VD: KDI-001"
            autoComplete="off"
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center font-bold bg-red-50 p-2 rounded-lg">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full mt-2 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 btn-vibrant text-lg"
        >
          <LogIn className="w-6 h-6" />
          Tham Gia Ngay
        </button>
      </form>
    </div>
  );
};
