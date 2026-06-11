import "./globals.css";

export const metadata = {
  title: "kejisu 免费 AI 绘图站",
  description: "无需登录、无需点数，输入提示词即可生成图片"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
