const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const x={};x.self=x;vm.createContext(x);
for(const f of ['elizabot','bell'])vm.runInContext(fs.readFileSync(__dirname+'/'+f+'.js','utf8'),x);
const b=new x.ElizaBot(true);
const keys=new Set(x.elizaKeywords.map(r=>r[0]));
assert.equal(keys.size,x.elizaKeywords.length);
let patterns=0, answers=0;
for(const [key,rank,rules] of x.elizaKeywords){
 for(const [pattern,lines] of rules){
  patterns++;
  const captures=new RegExp('(?:'+pattern+')|').exec('').length-1;
  for(const line of lines){
   if(line.startsWith('goto '))assert(keys.has(line.slice(5)));
   for(const m of line.matchAll(/\((\d+)\)/g))assert(+m[1]<=captures,key+' '+pattern);
   if(!line.startsWith('goto '))answers++;
  }
 }
}
console.log({keywords:keys.size,patterns,answers});
const tests=[
 ['Why the polka-dot socks','Cinnamon Slop Crunch'],
 ['My girlfriend made me come here','Your partner wanted you to come here'],
 ['They always tease us','differently'],['Men are all alike','frequency'],
 ['I remember my first radio','your first radio'],['I think you are funny','I am funny'],
 ['I am unhappy','sit down'],['I feel sad','quietly'],['I am proud','what happened'],
 ['I need help','where you got stuck'],['I wish I could fly','would have to change'],
 ["I don't want to",'let it play'],["I don't want to work",'rather do'],
 ['you forgot','standing up'],['where are you from','Belle River'],['what is your name','extra E'],
 ['tell me a joke','chair'],['hello','Director'],['version','ElizaBot 1.1'],['say three without an e','Trois'],
 ['reticulating splines','professional'],['who are you','Astra Bell'],['22 minutes','31,680'],
 ['I want to build a spaceship','build a spaceship'],['my cat is hungry','Your cat is hungry'],
 ['GOTO 10','line 30'],['do you love me','mic open'],['I think my work is done','your work'],
 ['Bye','last record']
];
for(const [s,ans] of tests){b.reset();const out=b.transform(s);assert(out.toLowerCase().includes(ans.toLowerCase()),s+' -> '+out)}
b.reset();b.transform('My mother plays piano');assert.equal(b.mem.length,1);assert.match(b.transform('hmm'),/your mother/);
assert.equal(b.mem.length,0);b.transform('I want a bicycle');assert.match(b.transform('hmm'),/bicycle/);
assert.notEqual(b.transform('sock'),b.transform('sock'));b.reset();
console.log(tests.length+' standalone ElizaBot cases, structure, FIFO and rotation passed');
