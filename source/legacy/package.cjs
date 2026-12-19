const fs=require('fs');
const source=name=>fs.readFileSync('work/'+name,'utf8').replace('//NEXT','');
const scripts=['rift.js','hud.js','flight.js'].map(source);
const data=fs.readFileSync('work/night.mp3').toString('base64');
const game=source('arena.html').replace('INSERTTRACK',data).replace('//INSERTJS',()=>'(function(){\n'+scripts.join('\n')+'\n})();');
fs.writeFileSync('outputs/天刑追猎-完整版.html',game);
