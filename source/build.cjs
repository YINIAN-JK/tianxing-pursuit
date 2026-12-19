const fs = require('fs'), path = require('path');
const here = __dirname, root = path.resolve(here, '..');
const docs = path.join(root, 'docs');
const read = n => fs.readFileSync(path.join(here, n), 'utf8').replace(/^\s*\/\/NEXT\s*$/gm, '').trim();
const dat = (n, t) => 'data:' + t + ';base64,' + fs.readFileSync(path.join(here, n)).toString('base64');
const domain = process.argv[2] || 'https://yinian-jk.github.io/tianxing-pursuit';
const flight = read('flight.js'), cut = (a, b) => flight.slice(flight.indexOf(a), flight.indexOf(b));
const audio = cut('function audioStart', 'function fit').replace("case 'win':", [
  "case 'charged':ping(512,1032,.25,.13,'triangle');ping(780,1550,.36,.11,'sine',.15);break;",
  "case 'ult':ping(74,981,.65,.21,'sawtooth');ping(161,32,.99,.32);break;",
  "case 'swap':ping(498,746,.22,.105,'triangle');break;",
  "case 'block':ping(261,743,.24,.16);break;",
  "case 'win':"].join('\n')).replace('song.volume=.49', 'song.volume=.46');
const movie = cut('const canRecord', 'function loop').replace('resize(720,1280)', 'render.resize(720,1280)').replace("$('play').textContent='播放';", "$('play').textContent='播放';$('rate').textContent=rate+'×';");
function output(inline) {
  const art = inline ? dat('postpic.jpg', 'image/jpeg') : './card.jpg';
  const src = ['core', 'quest', 'engine', 'lite', 'display', 'pilot', 'tickets', 'app', 'media2', 'control'].map(n => read(n + '.js')).join('\n')
    .replace('__AUDIOFX__', () => audio).replace('__MOVIE__', () => movie).replace('__TILES__', () => read('qr-data.json')).replace('__ART__', () => art);
  const app = '(()=>{\n' + src + '\n})();';
  if (app.includes('</script')) throw Error('Invalid embedded script');
  new Function(app);
  const result = read('game.html').replace('__STYLE__', () => read('game.css')).replace('__APP__', () => app).replace('__ICON__', () => dat('icon.png', 'image/png')).replace('__AUDIO__', () => inline ? dat('pursuit.mp3', 'audio/mpeg') : './pursuit.mp3').replaceAll('__SITE__', domain);
  if (/__[A-Z]+__/.test(result)) throw Error('Missing replacement');
  return result + '\n';
}
fs.mkdirSync(docs, { recursive: true });
fs.writeFileSync(path.join(docs, 'index.html'), output(false));
fs.copyFileSync(path.join(here, 'postpic.jpg'), path.join(docs, 'card.jpg'));
fs.copyFileSync(path.join(here, 'pursuit.mp3'), path.join(docs, 'pursuit.mp3'));
const standaloneDir = path.join(root, 'standalone');
fs.mkdirSync(standaloneDir, { recursive: true });
const standalone = path.join(standaloneDir, '天刑追猎-霓虹远征.html');
fs.writeFileSync(standalone, output(true));
console.log(fs.readdirSync(docs).map(n => n + ' ' + fs.statSync(path.join(docs, n)).size).join(' / '), ' | standalone', fs.statSync(standalone).size);
