import Koa from "koa";
import { httpServerHandler } from "cloudflare:node";
import React from "react";
import { renderToString } from "react-dom/server";
import { App } from "./components/App";

const app = new Koa();

// HTML 模板函数
function renderHTML(reactHTML: string): string {
  return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Koa + React SSR on Cloudflare Workers</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
  </style>
</head>
<body>
  <div id="root">${reactHTML}</div>
  <script src="/bundle.js"></script>
</body>
</html>
  `.trim();
}

// SSR 路由
app.use(async (ctx) => {
  // 如果请求的是静态资源，跳过（由 Cloudflare Assets 处理）
  if (ctx.path.startsWith('/bundle.')) {
    return;
  }

  // 服务端渲染 React 组件
  const reactHTML = renderToString(React.createElement(App));

  // 返回完整的 HTML 页面
  ctx.type = 'text/html';
  ctx.body = renderHTML(reactHTML);
});

app.listen(8080);

export default httpServerHandler({ port: 8080 });
