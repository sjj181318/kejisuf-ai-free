# kejisu 免费 AI 绘图站

这是一个不需要注册、不需要点数、不需要 Supabase、不需要管理员后台的免费绘图版本。

## 功能

- 打开网站即可使用
- 输入提示词生成图片
- 选择 1:1、横图、竖图
- 下载生成图片
- 无充值、无点数、无后台审核

## 重要说明

这个版本对用户免费，但如果使用 OpenAI API，实际生成成本会从网站所有者的 OpenAI API 账户扣费。

## Vercel 环境变量

只需要设置 2 个：

```env
OPENAI_API_KEY=你的 OpenAI API Key
OPENAI_IMAGE_MODEL=gpt-image-1
```

## 部署

1. 解压 ZIP
2. 上传解压后的所有文件到 GitHub 仓库最外层
3. Vercel 导入 GitHub 项目
4. Framework 选择 Next.js
5. Root Directory 选择 root
6. 设置环境变量
7. Deploy
