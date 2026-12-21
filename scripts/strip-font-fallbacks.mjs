// Drop legacy woff/ttf fallbacks from inlined KaTeX @font-face rules in the
// single-file build. Modern browsers all take the woff2 data URI; keeping the
// other formats costs ~1 MB of base64 in the HTML for nothing.
import fs from 'node:fs';
import path from 'node:path';

const htmlPath = path.resolve('dist/index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
const before = html.length;

html = html.replace(
  /,url\(data:font\/(?:woff|ttf);base64,[A-Za-z0-9+/=]+\)\s*format\("(?:woff|truetype)"\)/g,
  '',
);

if (html.length !== before) {
  fs.writeFileSync(htmlPath, html);
  console.log(
    `strip-font-fallbacks: removed ${(before - html.length) / 1024} KiB of woff/ttf data URIs`,
  );
} else {
  console.log('strip-font-fallbacks: nothing to strip');
}
