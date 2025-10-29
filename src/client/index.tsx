import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../components/App';

// 获取服务端渲染的根元素
const rootElement = document.getElementById('root');

if (rootElement) {
  // 使用 hydrateRoot 进行客户端激活（hydration）
  hydrateRoot(rootElement, <App />);
  console.log('✅ React 客户端已激活 (hydrated)');
} else {
  console.error('❌ 找不到 #root 元素');
}
