/**
 * 从 output-html-help 生成 MHTML 单文件（.mht /.mhtml）：整本手册一个文件，用浏览器打开即完整
 * 先执行: npm run docs:build-html-help
 */
const fs = require('fs')
const path = require('path')
const { load } = require('cheerio')

const root = path.join(__dirname, '..')
const helpDir = path.join(root, 'output-html-help')
const outFile = path.join(root, 'vDisk用户手册.mht')

const PAGE_ORDER = [
  'vdisk5/index.html',
  'vdisk5/create_windows_img.html',
  'vdisk5/create_linux_img.html',
  'vdisk5/yigoubushuxitong.html',
  'vdisk5/zhizuoqidongUpan.html',
  'vdisk5/quick-Installation.html',
  'vdisk5/zengjiashanchuguazaizhuomian.html',
  'vdisk5/zhuomianshichangbushu.html',
  'vdisk5/ruhexiugaifangwenmoshi.html',
  'vdisk5/cebianlanxinxi.html',
  'vdisk5/piliangzhuomianbizhi.html',
  'vdisk5/shiyongkaijixuandan.html',
  'vdisk5/yincangzhidingxitong.html',
  'vdisk5/ruheyouhuazhuomiantuisongxiaolv.html',
  'vdisk5/update_windows.html',
  'vdisk5/update_linux.html',
  'vdisk5/bencunhuangxiazai.html',
  'vdisk5/ruheqingkongshuju.html',
  'vdisk5/chongchuandangexitong.html',
  'vdisk5/zhongduanmima.html',
  'vdisk5/wangluoguankong.html',
  'vdisk5/yingjianpeizhidaochu.html',
  'vdisk5/shangjirenzhengshiming.html',
  'vdisk5/OCRzhuomianshenji.html',
  'vdisk5/fenzushiyongtongji.html',
  'vdisk5/fenzuneiSSDjiankang.html',
  'vdisk5/jihuaguanliyunzhuomian.html',
  'vdisk5/kebiaogongnengshuoming.html',
  'vdisk5/daorukebiao.html',
  'vdisk5/shoudongpaike.html',
  'vdisk5/kebiaoliandong.html',
  'vdisk5/zidongyunweidaping.html',
  'vdisk5/kuaishuguanliquyu.html',
  'vdisk5/zengjiajiankongshebei.html',
  'vdisk5/xinzengmenjinshebei.html',
  'vdisk5/xiaochengxuguanliyunzhuomian.html',
  'vdisk5/weixingongzhonghaotongzhi.html'
]

if (!fs.existsSync(helpDir)) {
  console.error('请先执行: npm run docs:build-html-help')
  process.exit(1)
}

const assetsDir = path.join(helpDir, 'assets')
const cssFiles = fs.readdirSync(assetsDir).filter(f => f.endsWith('.css'))
const mainCss = cssFiles.find(f => f.startsWith('style.')) || cssFiles[0]
let inlineCss = ''
if (mainCss) {
  inlineCss = fs.readFileSync(path.join(assetsDir, mainCss), 'utf8')
}
const vpIconsPath = path.join(helpDir, 'vp-icons.css')
if (fs.existsSync(vpIconsPath)) {
  inlineCss += '\n' + fs.readFileSync(vpIconsPath, 'utf8')
}

/** 收集的 MHTML 资源部分：{ contentLocation, contentType, base64 } */
const mimeParts = []
let partIndex = 0

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  if (ext === '.png') return 'image/png'
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
  if (ext === '.gif') return 'image/gif'
  return 'image/png'
}

function embedImagesAsMimeParts(html) {
  return html.replace(/<img\s+([^>]*?)src="([^"]+)"([^>]*)>/gi, (_, before, src, after) => {
    if (src.startsWith('data:')) {
      const match = src.match(/^data:(image\/[^;]+);base64,(.+)$/)
      if (match) {
        const contentType = match[1]
        const base64 = match[2]
        const loc = 'part' + partIndex++
        mimeParts.push({ contentLocation: loc, contentType, base64 })
        return '<img ' + before + 'src="' + loc + '"' + after + '>'
      }
      return '<img ' + before + 'src="' + src + '"' + after + '>'
    }
    let localPath = src.replace(/^\//, '').replace(/^\.\//, '')
    if (localPath.startsWith('assets/')) {
      const full = path.join(helpDir, localPath)
      try {
        const buf = fs.readFileSync(full)
        const contentType = getMimeType(full)
        const base64 = buf.toString('base64')
        const loc = 'part' + partIndex++
        mimeParts.push({ contentLocation: loc, contentType, base64 })
        return '<img ' + before + 'src="' + loc + '"' + after + '>'
      } catch (_) {}
    }
    return '<img ' + before + 'src="' + src + '"' + after + '>'
  })
}

const toc = []
const sections = []

for (let i = 0; i < PAGE_ORDER.length; i++) {
  const rel = PAGE_ORDER[i]
  const filePath = path.join(helpDir, rel)
  if (!fs.existsSync(filePath)) continue
  const html = fs.readFileSync(filePath, 'utf8')
  const $ = load(html)
  const $doc = $('.vp-doc').first()
  if (!$doc.length) continue
  let content = $doc.html() || ''
  let title = ($('title').text() || '').split('|')[0].trim()
  if (!title) {
    const titleMatch = content.match(/<h1[^>]*>([^<]+)</)
    title = titleMatch ? titleMatch[1].replace(/​/g, '').trim() : rel.replace(/\.html$/, '').replace(/^vdisk5\//, '')
  }
  content = embedImagesAsMimeParts(content)
  const id = 'sec-' + i
  toc.push({ id, title })
  sections.push('<section id="' + id + '" class="manual-section">' + content + '</section>')
}

const tocHtml = '<nav id="toc" class="sidebar-nav"><h2 class="sidebar-title">目录</h2><ul class="sidebar-list">' +
  toc.map(t => '<li><a href="#' + t.id + '">' + t.title + '</a></li>').join('') + '</ul></nav>'

const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>vDisk 用户手册</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "Segoe UI", Arial, sans-serif; margin: 0; line-height: 1.6; color: #213547; }
    .layout { overflow: hidden; }
    .sidebar { float: left; width: 280px; background: #f8f9fa; border-right: 1px solid #e2e6ea; min-height: 100vh; }
    .sidebar-nav { padding: 16px 12px 24px; }
    .sidebar-title { font-size: 15px; font-weight: bold; margin: 0 0 12px; padding: 0 8px; color: #213547; }
    .sidebar-list { list-style: none; margin: 0; padding: 0; }
    .sidebar-list li { margin: 0; }
    .sidebar-list a { display: block; padding: 6px 12px; color: #476582; text-decoration: none; font-size: 14px; }
    .sidebar-list a:hover { color: #0969da; background: #e8eaed; }
    .sidebar-list a.active { color: #0969da; font-weight: bold; }
    .main-wrap { margin-left: 280px; padding: 0; }
    .main-content { max-width: 900px; margin: 0 auto; padding: 24px 32px 48px; }
    .main-content h1:first-child { margin-top: 0; }
    .manual-section { margin-bottom: 48px; padding-bottom: 24px; border-bottom: 1px solid #eee; }
    .manual-section:last-child { border-bottom: none; }
    ${inlineCss}
  </style>
</head>
<body>
  <div class="layout">
    <div class="sidebar">${tocHtml}</div>
    <div class="main-wrap">
      <main class="main-content">
        <h1>vDisk 用户手册</h1>
        ${sections.join('\n')}
      </main>
    </div>
  </div>
  <script>
    (function(){
      var links = document.querySelectorAll('#toc a');
      function updateActive() {
        var top = (window.scrollY || document.documentElement.scrollTop) + 100;
        var current = null;
        for (var i = 0; i < links.length; i++) {
          var href = links[i].getAttribute('href');
          if (!href || href.indexOf('#') !== 0) continue;
          var s = document.getElementById(href.slice(1));
          if (s && s.offsetTop <= top) current = links[i];
        }
        for (var j = 0; j < links.length; j++) {
          if (links[j].classList) links[j].classList.toggle('active', links[j] === current);
        }
      }
      if (window.addEventListener) {
        window.addEventListener('scroll', updateActive);
        window.addEventListener('load', updateActive);
      }
    })();
  </script>
</body>
</html>`

// 生成 MHTML（RFC 2557 / multipart/related）
const BOUNDARY = '----=_NextPart_000_001_' + Date.now()
const CRLF = '\r\n'

function mimeEncodeHeaderValue(s) {
  return '=?UTF-8?B?' + Buffer.from(s, 'utf8').toString('base64') + '?='
}

const mimeHeaders = [
  'MIME-Version: 1.0',
  'Content-Type: multipart/related; type="text/html"; boundary="' + BOUNDARY + '"',
  'Subject: ' + mimeEncodeHeaderValue('vDisk 用户手册'),
  ''
]

const parts = []
// 第一段：HTML
parts.push(
  CRLF + '--' + BOUNDARY + CRLF +
  'Content-Type: text/html; charset="utf-8"' + CRLF +
  'Content-Transfer-Encoding: 8bit' + CRLF +
  'Content-Location: vDisk用户手册.html' + CRLF +
  CRLF +
  fullHtml.replace(/\r\n/g, '\n').replace(/\n/g, CRLF)
)
// 后续段：图片等
for (const p of mimeParts) {
  parts.push(
    CRLF + '--' + BOUNDARY + CRLF +
    'Content-Type: ' + p.contentType + CRLF +
    'Content-Transfer-Encoding: base64' + CRLF +
    'Content-Location: ' + p.contentLocation + CRLF +
    CRLF +
    (p.base64.replace(/(.{76})/g, '$1' + CRLF).replace(/(\r\n)+$/, '') + CRLF)
  )
}
parts.push(CRLF + '--' + BOUNDARY + '--' + CRLF)

const mhtmlContent = mimeHeaders.join(CRLF) + parts.join('')
fs.writeFileSync(outFile, mhtmlContent, 'utf8')
console.log('已生成 MHTML 单文件: vDisk用户手册.mht')
console.log('用 Edge / 浏览器直接打开该 .mht 文件即可，整本完整、格式保留。')
console.log('（若需 .mhtml 扩展名，可将文件重命名为 vDisk用户手册.mhtml）')
