import React, { useState } from 'react';

export function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      maxWidth: '800px',
      margin: '50px auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center'
    }}>
      <h1>🚀 Koa + React SSR on Cloudflare Workers</h1>

      <div style={{
        margin: '40px 0',
        padding: '30px',
        backgroundColor: '#f0f0f0',
        borderRadius: '10px'
      }}>
        <h2>计数器示例</h2>
        <p style={{ fontSize: '48px', margin: '20px 0' }}>{count}</p>
        <div>
          <button
            onClick={() => setCount(count + 1)}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              margin: '5px',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px'
            }}
          >
            增加
          </button>
          <button
            onClick={() => setCount(count - 1)}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              margin: '5px',
              cursor: 'pointer',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px'
            }}
          >
            减少
          </button>
          <button
            onClick={() => setCount(0)}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              margin: '5px',
              cursor: 'pointer',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px'
            }}
          >
            重置
          </button>
        </div>
      </div>

      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#e7f3ff',
        borderRadius: '10px',
        textAlign: 'left'
      }}>
        <h3>📚 技术栈</h3>
        <ul>
          <li>⚡ Cloudflare Workers - 边缘计算</li>
          <li>🎨 Koa - Node.js Web 框架</li>
          <li>⚛️ React - UI 库</li>
          <li>🔧 TypeScript - 类型安全</li>
          <li>📦 Webpack - 模块打包</li>
          <li>🎯 Server-Side Rendering - 首屏渲染</li>
          <li>💧 Hydration - 客户端激活</li>
        </ul>
      </div>
    </div>
  );
}
