const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
process.chdir(__dirname);
const src=f=>fs.readFileSync(f,'utf8');
assert.equal(crypto.createHash('sha256').update(src('elizabot.js')).digest('hex'),'14396b158f4dec72efae6719976dce4412c508463591977bf7875f8edbe039fc');
let html=src('desk.html');
for (const [slot,file] of Object.entries({ENGINE:'elizabot',DATA:'bell',PIXEL:'portrait',PRODUCER:'producer',APP:'desk'})){
 const script=src(file+'.js');
 assert(!/<\/script/i.test(script));assert(html.includes('/*'+slot+'*/'));
 html=html.replace('/*'+slot+'*/',()=>script);
}
fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('docs/index.html',html);
