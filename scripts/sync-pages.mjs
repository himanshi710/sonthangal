import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const assetsDir = path.join(distDir, 'assets')

if (!fs.existsSync(distDir)) {
  throw new Error('dist directory not found. Run "npm run build" first.')
}

const assetFiles = fs.readdirSync(assetsDir)
const jsFile = assetFiles.find((file) => file.endsWith('.js'))
const cssFile = assetFiles.find((file) => file.endsWith('.css'))

if (!jsFile || !cssFile) {
  throw new Error('Built asset files were not found in dist/assets.')
}

const rootAssetsDir = path.join(rootDir, 'assets')
fs.rmSync(rootAssetsDir, { recursive: true, force: true })
fs.cpSync(assetsDir, rootAssetsDir, { recursive: true })

for (const publicFile of ['favicon.svg', 'icons.svg']) {
  fs.copyFileSync(path.join(distDir, publicFile), path.join(rootDir, publicFile))
}

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>myapp</title>
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
      crossorigin="anonymous"
    />
    <script type="module">
      const isGitHubPages = window.location.hostname.endsWith('github.io')

      if (isGitHubPages) {
        const stylesheet = document.createElement('link')
        stylesheet.rel = 'stylesheet'
        stylesheet.crossOrigin = 'anonymous'
        stylesheet.href = '/sonthangal/assets/${cssFile}'
        document.head.appendChild(stylesheet)

        const script = document.createElement('script')
        script.type = 'module'
        script.crossOrigin = true
        script.src = '/sonthangal/assets/${jsFile}'
        document.head.appendChild(script)
      } else {
        const script = document.createElement('script')
        script.type = 'module'
        script.src = '/src/main.jsx'
        document.head.appendChild(script)
      }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script
      src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
      integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
      crossorigin="anonymous"
    ></script>
  </body>
</html>
`

fs.writeFileSync(path.join(rootDir, 'index.html'), html)
