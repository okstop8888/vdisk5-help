module.exports = {
  outFile: 'vDisk用户手册.pdf',
  outDir: '.',
  routePatterns: ['/vdisk5/**', '/index.html'],
  pdfOptions: {
    format: 'A4',
    margin: { top: '24px', right: '24px', bottom: '24px', left: '24px' },
    printBackground: true
  }
}
