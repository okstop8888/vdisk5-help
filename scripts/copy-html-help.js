const fs = require('fs')
const path = require('path')
const root = path.join(__dirname, '..')
const src = path.join(root, '.vitepress', 'dist')
const dest = path.join(root, 'output-html-help')
if (!fs.existsSync(src)) {
  console.error('.vitepress/dist 不存在，请先执行 npm run docs:build')
  process.exit(1)
}
function copyRecursive(from, to) {
  if (!fs.existsSync(to)) fs.mkdirSync(to, { recursive: true })
  for (const name of fs.readdirSync(from)) {
    const fromPath = path.join(from, name)
    const toPath = path.join(to, name)
    if (fs.statSync(fromPath).isDirectory()) copyRecursive(fromPath, toPath)
    else fs.copyFileSync(fromPath, toPath)
  }
}
if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true })
copyRecursive(src, dest)
console.log('已复制到 output-html-help/')
