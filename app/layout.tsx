import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '我的 Grok 聊天机器人',
  description: '使用 Vercel AI SDK + Grok 构建的聊天界面',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
