import { build } from 'vite'
import { rmSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { zipSync } from 'fflate'
import { relative } from 'node:path'

const read = (file) => readFileSync(file, 'utf8')
const credits = [
  'react/LICENSE',
  'react-dom/LICENSE',
  'scheduler/LICENSE',
  '@ui-sdk/core/LICENSE',
  '@ui-sdk/react/LICENSE',
  'fflate/LICENSE',
  'pinyin-pro/LICENSE',
  'three/LICENSE',
  'meshoptimizer/LICENSE.md',
  'lucide/LICENSE',
  'simple-icons/LICENSE.md',
  'simple-icons/DISCLAIMER.md',
]
  .map((file) => file + '\n' + read('node_modules/' + file))
  .concat('bilalgursen/liquid-glass\n' + read('src/vendor/liquid-glass/LICENSE'))
  .join('\n\n')
writeFileSync('dist/THIRD_PARTY.txt', credits)
process.env.ISLET_INLINE = '1'
await build()
const offline = read('output/inline/index.html')
  .replace(
    '<link rel="icon" type="image/svg+xml" href="./mill.svg">',
    () =>
      '<link rel="icon" href="data:image/svg+xml;base64,' +
      Buffer.from(read('dist/mill.svg')).toString('base64') +
      '">',
  )
  .replace(
    /<script [^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/,
    (_, path) =>
      '<script type="module">' +
      read('output/inline/' + path).replace(/<\/script/gi, '<\\/script') +
      '</script>',
  )
  .replace(
    /<link rel="stylesheet" [^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/,
    (_, path) => '<style>' + read('output/inline/' + path) + '</style>',
  )
if (/(?:src|href)="\.\/assets\//.test(offline)) throw new Error('Unexpected non-inline resources')
const files = {}
for (const path of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!path.isFile()) continue
  const file = path.parentPath + '/' + path.name
  files[relative('dist', file).replaceAll('\\', '/')] = readFileSync(file)
}
mkdirSync('output', { recursive: true })
writeFileSync('output/islet-newtab.zip', zipSync(files))
writeFileSync('output/微观导航主页.html', offline + '\n<!--\n' + credits.replaceAll('--', '- -') + '\n-->')

rmSync('output/inline', { recursive: true, force: true })
