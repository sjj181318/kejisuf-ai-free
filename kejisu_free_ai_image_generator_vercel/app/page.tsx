"use client";
import { useState } from "react";

const examples = [
  "高端宠物食品电商主图，白色极简背景，摄影级质感，柔和自然光，专业商业广告",
  "蓝紫色科技感 AI 平台海报，未来感界面，3D 光效，高清商业设计",
  "可爱卡通头像，一个开心的柴犬宇航员，明亮色彩，干净背景，社交媒体头像"
];

export default function Home() {
  const [prompt, setPrompt] = useState(examples[0]);
  const [size, setSize] = useState("1024x1024");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!prompt.trim()) {
      setStatus("请先输入提示词。");
      return;
    }
    setLoading(true);
    setImage("");
    setStatus("正在生成图片，请稍等 10-30 秒...");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ prompt, size })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "生成失败");
      setImage(data.image);
      setStatus("生成成功，可以下载图片。");
    } catch (error: any) {
      setStatus(error.message || "生成失败，请检查 OpenAI API Key 或稍后再试。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div className="shell">
        <nav className="nav">
          <div className="logo">
            <div className="logo-mark">K</div>
            <div>
              <div className="logo-text">kejisu</div>
              <div style={{fontSize: 12, color: "rgba(255,255,255,.52)"}}>免费 AI 绘图站</div>
            </div>
          </div>
          <div className="badge">无需登录 · 无需点数 · 直接生成</div>
        </nav>

        <section className="hero">
          <div>
            <div className="kicker">AI Image Generation Platform</div>
            <h1>kejisu AI<br /><span className="grad">免费绘图站</span></h1>
            <p className="lead">
              这个版本去掉了注册、充值、点数和管理员后台。用户打开网站后，输入提示词即可直接生成图片。
            </p>
          </div>
          <div className="panel">
            <div className="preview-card">
              <div className="preview-title">kejisu</div>
              <div className="preview-grid">
                <div className="stat"><strong>0点</strong><span>无需余额</span></div>
                <div className="stat"><strong>免登录</strong><span>打开即用</span></div>
                <div className="stat"><strong>AI图</strong><span>实时生成</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="generator">
          <div className="panel form">
            <label>输入图片提示词</label>
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="描述你想生成的图片..." />
            <label style={{marginTop: 14}}>图片尺寸</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="1024x1024">1:1 正方形 1024×1024</option>
              <option value="1536x1024">横图 1536×1024</option>
              <option value="1024x1536">竖图 1024×1536</option>
            </select>
            <button className="primary" onClick={generate} disabled={loading}>{loading ? "生成中..." : "免费生成图片"}</button>
            <div className="note">提示：此版本对用户免费，但如果使用 OpenAI API，实际 API 成本会由网站所有者的 OpenAI 账户承担。</div>
            {status && <div className="status">{status}</div>}
            <div className="examples">
              {examples.map((item) => (
                <button key={item} className="example" onClick={() => setPrompt(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="panel result">
            {image ? (
              <div>
                <img src={image} alt="AI 生成图片" />
                <a className="download" href={image} download="kejisu-ai-image.png">下载图片</a>
              </div>
            ) : (
              <div className="placeholder"><strong>生成结果会显示在这里</strong><br />输入提示词后点击「免费生成图片」</div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
