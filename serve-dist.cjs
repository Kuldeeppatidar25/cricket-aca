const fs = require('fs')
const http = require('http')
const path = require('path')

const root = path.join(__dirname, 'dist')
const port = Number(process.env.PORT || 5173)
const host = '127.0.0.1'

const types = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
}

http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0])
    const requestedPath = url === '/' ? 'index.html' : url.replace(/^\/+/, '')
    const file = path.join(root, requestedPath)

    if (!file.startsWith(root)) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }

    fs.readFile(file, (error, data) => {
      if (error) {
        fs.readFile(path.join(root, 'index.html'), (fallbackError, fallbackData) => {
          if (fallbackError) {
            res.writeHead(404)
            res.end('Not found')
            return
          }

          res.writeHead(200, { 'Content-Type': 'text/html' })
          res.end(fallbackData)
        })
        return
      }

      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
      res.end(data)
    })
  })
  .listen(port, host, () => {
    console.log(`Serving http://${host}:${port}/`)
  })
