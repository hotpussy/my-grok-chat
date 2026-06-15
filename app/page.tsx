'use client';

import { useChat } from 'ai/react';
import { useState } from 'react';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="p-4 border-b border-gray-800 bg-gray-900">
        <h1 className="text-3xl font-bold text-center">我的 Grok 聊天机器人</h1>
        <p className="text-center text-gray-400 mt-1">Powered by xAI Grok + Vercel</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-4xl mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 mt-20">
            <div className="text-6xl mb-4">👋</div>
            <p className="text-xl">你好！我是 Grok</p>
            <p>有什么可以帮你的？</p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-5 py-4 rounded-3xl text-[17px] leading-relaxed shadow-sm ${m.role === 'user'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-100'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 px-5 py-4 rounded-3xl">思考中...</div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-800 bg-gray-900 max-w-4xl mx-auto w-full">
        <div className="flex gap-3">
          <input
            className="flex-1 bg-gray-800 border border-gray-700 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:border-blue-500 placeholder-gray-500"
            value={input}
            placeholder="输入消息... (支持流式输出)"
            onChange={handleInputChange}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 px-8 rounded-2xl font-medium disabled:opacity-50 transition-colors"
          >
            发送
          </button>
        </div>
        <p className="text-center text-xs text-gray-500 mt-3">Grok-4 • 免费额度可用</p>
      </form>
    </div>
  );
}
