#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

// 运行stdio示例服务器
const serverPath = path.join(__dirname, '..', 'playground', 'servers', 'stdio.ts');
const child = spawn('npx', ['ts-node', serverPath], {
  stdio: 'inherit',
  cwd: path.join(__dirname, '..')
});

child.on('error', (error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

child.on('close', (code) => {
  process.exit(code);
});