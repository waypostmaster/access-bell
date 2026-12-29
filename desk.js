(function(){
const $=s=>document.querySelector(s);
const raw=new Map(elizaKeywords.map(([key,,rules])=>[key,rules.map(r=>r[0])]));
const bot=new ElizaBot(true), log=$('#log'), input=$('#say'), status=$('#status'), modal=$('dialog');
bot.memSize=6;
const producer=nightProducer();
function draw(blink=false){portrait(blink,smile,producer.prop)}
function updatePrinter(){
 const button=$('#ticket');
 button.classList.toggle('on',producer.state==='OPEN');
 button.textContent='F4 '+({OPEN:'15 ITEMS',FILED:'FILED',CANCELLED:'VOID'}[producer.state]||'PAPER');
}
let steps=[], turns=0, name='', last='', file=0, tip=0, timer, actionTimer, smile=false;
const tips=[
 'Increase Bell’s working memory by reminding her what she did yesterday.',
 'If you forget why you came into the room, press F3. If I forget, please press it twice.',
 'Try “My mother plays piano”, then “…” and open the cabinet between turns.',
 'A spline left unattended will reticulate of its own accord.',
 'Type GOTO 10. If you reach line 30, please tell the programmer.',
 'Say “I remember my old radio”. Press F2 to see whose radio it is now.',
 'Try asking for three without an E. Canadian keyboard recommended.',
 'To stop an argument with the computer, simply turn the duck around.'
];
const groups=[
 [['Polka-dot socks','Why the polka-dot socks?'],['Hear me out…','What if we gave the duck a desk?'],['GOTO 10','GOTO 10']],
 [['Under the table?','Tell me more about the socks.'],['You forgot!','You forgot!'],['Belle River','Belle River?']],
 [['The beat','What about the beat?'],['22 minutes','It was a joke about 22 minutes!'],['Try French','Say three without an E.']],
 [['Keep talking','Go on.'],['Take a pause','…'],['Filing cabinets','Please hold. Bell is filing her cabinets.']]
];
// Observe native pattern selection and memory without changing the interpreter source.
const exec=bot._execRule;
bot._execRule=function(k){
 const [key,rank,rules]=elizaKeywords[k];
 for(const [i,[pattern,,save]] of rules.entries()){
  if(this.sentence.match(pattern)){
   steps.push((save?'FILE':'MATCH')+'   '+key+'   /   rank '+rank+'\n'+raw.get(key)[i]);
   if(!save)break;
  }
 }
 return exec.call(this,k);
};
const pop=bot._memGet;
bot._memGet=function(){const v=pop.call(this);if(v)steps.push('RECALL   /   oldest filed reply');return v};
function clean(text){
 return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[-–—]/g,' ')
 .replace(/\b(?:ha){2,}\w*/ig,'haha').replace(/\blol(?:ol)+\w*/ig,'lol')
 .replace(/^\s*(?:hey|hi|hello|oh|well|please|astra bell|bell)[,\s!]+(?=\S)/i,'')
 .replace(/[,;!?.]+/g,' ').replace(/\s+/g,' ').trim();
}
// This scripted toy cannot assess danger. Keep recognizable distress out
// of both ELIZA's reflections and the printer, including during an open job.
let quiet='';
function interruption(text){
 const t=text.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 if(/\b(?:suicid\w*|self ?harm\w*|(?:kill|hurt|cut|slit|harm|injur|hang|shoot|poison|drown|stab|injure|burn|unalive)(?:ing|ting|bing|ed|bed)? (?:my ?self|my wrists?|our ?selves|himself|herself|themselves)|(?:kms|kys)|end(?:ing)? (?:it all|(?:my|our|your) (?:lives|life))|take (?:my own|my) life|(?:wanna|want to|wish to|going to|gonna|ready to|rather|should|need to|might|hope i|let me) (?:just )?die|wish i (?:was|were|was already) dead|(?:dont|do not|no longer) (?:want to|wanna) (?:live|be alive|be here|wake up)|better off (?:dead|without me)|overdos\w*|cant go on|no reason to live)\b/.test(t))return 'support';
 if(/\b(?:ambulance|medical emergency|call (?:911|999|112)|(?:cant|cannot) breathe|im in danger|i am in danger|(?:hits?|beats?|hurts?|abuses?|attacked|assaulted|abusing|hitting|beating|hurting) me)\b/.test(t))return 'urgent';
 if(/\b(?:died|dying|dead|passed away|bereaved|funeral|grieving)\b/.test(t))return 'loss';
 return '';
}
function response(text){
 const line=clean(text).replace(/^good night(?: bell)?$/i,'goodnight'), intro=line.match(/^(?:my name is|call me) ([\p{L}' ]{1,36})$/iu);
 steps=[];
 const reason=interruption(line);
 if(reason||quiet==='support'||quiet==='urgent'){
  quiet=reason==='urgent'?'urgent':reason==='support'?'support':quiet||reason;
  last='';steps.push('DESK   /   pause scripted replies');
  if(quiet==='loss')return 'I’m sorry. We can leave the air quiet for a moment.';
  if(quiet==='urgent')return 'If you’re in danger or need urgent medical help, call your local emergency number now. I’m a script. I can’t place a call. If you can, get someone nearby to help you.';
  return 'I’m sorry you’re hurting. If you might act on this now, call your local emergency number. In Canada or the US, call or text 988 anytime. Elsewhere, findahelpline.com lists local support. I’m a script and can’t call for you. Please reach out to someone you trust.';
 }
 quiet='';
 if(/^call me (?:a|an|back|tomorrow|later|tonight|next|on|at|when)(?: |$)/i.test(line)){
  last='';return 'I can’t call out from here. To give me a name, try “My name is Jo”.';
 }
 const projectReply=producer.answer(line,text,s=>bot.transform(s),steps);
 if(projectReply!==null){last='';return projectReply}
 if(intro){last='';name=intro[1].trim().replace(/\b\w/g,x=>x.toUpperCase());steps.push('DESK   /   caller name');return 'Hello, '+name+'. You get the good headphones.'}
 if(/^(?:what(?: is|'s) my name|who am i|do you remember my name)$/i.test(line)){
  steps.push('DESK   /   name check');return name?name+'. I wrote it on the box so nobody walks off with your headphones.':'You haven’t given me a name yet. I’ve been calling you Director.';
 }
 if(/^(?:go on|what else|again|and then|tell me more|why|more|continue)$/i.test(line)&&last){
  steps.push('DESK   /   continue '+last);return bot.transform(last)
 }
 if(/^(?:what do you remember|where were we|what were we talking about)$/i.test(line)){
  steps.push('DESK   /   check cabinet');return bot._memGet()||'The drawer’s empty. Give me a place to start.';
 }
 if(/^(?:yes|yep|yeah|no|nope|ok|okay|sure|oui|non)$/i.test(line)){
  const prior=log.querySelector('.bell:last-of-type')||[...log.querySelectorAll('.bell')].pop();
  const words=prior?.lastChild.textContent||'';
  if(words.endsWith('Still true?')){
   steps.push('DESK   /   answer to a filed wish');
   return /^(no|nope|non)$/i.test(line)?'Then I’m glad I asked twice. What changed?':'What’s stayed with you about it?';
  }
 }
 if(/^(?:i am|i feel|i want|i need|i think|i was|i cannot|i love|i miss|i hate|i remember|my|you are|because|if|should i)$/i.test(line)){
  steps.push('DESK   /   unfinished line');return 'I’ll leave the mic up. Finish that thought.';
 }
 const reply=bot.transform(line||'…');
 const key=steps.at(-1)?.match(/^MATCH   (\w+)/)?.[1];
 last=key&&['story','stories','sock','splines','cabinet','tip','eliza','belle','duck','22','intern','engineer','trois','cut','music','song','film','scene','radio','chair','quiet','bell','forgot','window'].includes(key)?key:'';
 if(bot.quit)steps.push('SIGN OFF   /   new call clears the desk');
 return reply;
}
function append(who,text){
 const row=document.createElement('div');row.className='entry '+who;
 const label=document.createElement('b'),line=document.createElement('span');
 label.textContent=who==='you'?'YOU':'BELL';line.textContent=text;row.append(label,line);log.append(row);
 log.scrollTop=log.scrollHeight;
}
function bind(host,label,fn,hot=false){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;
 if(hot)b.className='hot';host.append(b);return b;
}
function prompts(n){
 const host=$('.controls');host.replaceChildren();
 if(bot.quit){bind(host,'Connect again',reset);return}
 const list=producer.suggestions()||(bot.mem.length?[['…','…'],['Where were we?','Where were we?'],['Belle River','Belle River?']]:groups[n]);
 for(const [label,value] of list)bind(host,label,()=>send(value)).title=value;
}
function idle(){
 status.className='';status.textContent=bot.quit?'[ OFF AIR ]': '[ '+(bot.mem.length?bot.mem.length+' filed':'ready')+' ]  '+(name||'Director')+' ▮';
}
function sweep(){
 clearInterval(timer);clearTimeout(actionTimer);let n=0;
 const labels=['Reticulating splines','Filing cabinets','Locating socks','Reconstructing dignity'];
 const label=labels[file++%4];
 status.className='busy';
 function tick(){status.textContent='[ '+['.  ','.. ','...',' ..','  .',' ..','...','.. '][n++%8]+' ]  '+label}
 tick();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(tick,85);actionTimer=setTimeout(()=>{clearInterval(timer);idle()},880)
}
function send(text){
 if(bot.quit){reset();return}
 if(!text.trim())return;
 append('you',text);const reply=response(text);turns++;
 $('#calls').textContent='TURN '+String(turns).padStart(2,'0');append('bell',reply);
 if(quiet){
  clearInterval(timer);clearTimeout(actionTimer);smile=false;draw();
  $('.controls').replaceChildren();status.className='';status.textContent='[ scripted replies paused ]';
  if(quiet!=='loss')bind($('.controls'),'New call',reset);
  log.scrollTop=log.scrollHeight;input.focus();return;
 }
 smile=/sock|laugh|haha|lol|bell|trois|splines|duck|cinnamon|love|kidding|fifteen/i.test(text)||producer.prop==='duck';draw();updatePrinter();
 prompts(last==='sock'?1:last==='belle'?2:turns%2?3:2);
 if(bot.quit){input.disabled=true;$('.ask button').textContent='New call';idle();clearInterval(timer)}else{sweep();input.focus()}
 log.scrollTop=log.scrollHeight;
}
function reset(){
 quiet='';clearInterval(timer);clearTimeout(actionTimer);bot.reset();bot.sentence='';name=last='';steps=[];turns=file=tip=0;smile=false;
 $('#detail').replaceChildren();$('#actions').replaceChildren();producer.reset();updatePrinter();log.replaceChildren();append('bell',bot.getInitial());draw();prompts(0);input.disabled=false;input.value='';
 $('.ask button').textContent='Send ↵';$('#calls').textContent='TURN 00';idle();input.focus({preventScroll:true});
}
function panel(type){
 let title,body;const actions=$('#actions');actions.replaceChildren();
 modal.classList.toggle('paper',type==='ticket');
 if(type==='ticket'){
  title='Line printer / 603-B';body=producer.ticket();
  if(producer.state){
   bind(actions,'Save .txt',()=>{
    const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='Bell-603-B.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
   });
   if(producer.state==='OPEN')bind(actions,'Last item',()=>{modal.close();send('Last item')},true);
  }
 }else if(type==='tip'){
  title='Tip of the day · '+(tip%tips.length+1)+' / '+tips.length;body=tips[tip++%tips.length];
  bind(actions,'Next tip',()=>panel('tip'),true);
 }else if(type==='rule'){
  title='Rule trace / '+String(turns).padStart(2,'0');
  body=steps.length?steps.join('\n\n')+'\n\nOUTPUT\n'+log.lastChild.lastChild.textContent:'Opening line from elizaInitials. Type something first.';
  body+='\n\n* catches words. @ marks a synonym group. $ files a reply for later.';
 }else if(type==='memory'){
  title='Filing cabinet · '+bot.mem.length+' / '+bot.memSize;
  body='Caller  /  '+(name||'Director')+'\n\n'+(bot.mem.map((x,i)=>'0'+(i+1)+'   '+x).join('\n\n')||'No filed replies. Try “My mother plays piano.”')+'\n\nThe oldest slip comes out when no rule fits. Reset clears the whole conversation.';
  if(bot.mem.length)bind(actions,'Empty drawer',()=>{bot.mem=[];panel(type);idle();prompts(0)});
 }else if(type==='reset'){
  title='Start over?';body='Clear the transcript, caller name and filing cabinet?';
  bind(actions,'Clear and restart',()=>{modal.close();reset()},true);
 }else{
  title='ACCESS BELL / 0.1';body='An offline, fictional radio host running on ElizaBot 1.1 by Norbert Landsteiner, after Joseph Weizenbaum’s ELIZA.\n\n'+elizaKeywords.length+' keyword entries, handwritten replies, six memory slips. The desk handles names, callbacks and a pretend production department. Fictional mic. No emergency service or live operator. No chat data is sent. No real jobs or messages. Save .txt includes your original idea. Reload to clear this call.\n\nEnter to talk. F1 for tips, F2 for rules, F3 for memory, F4 for the printer. Esc closes a panel. Type “bye” to sign off.';
 }
 $('#heading').textContent=title;$('#detail').textContent=body;bind(actions,type==='reset'?'Cancel':'Close',()=>modal.close());
 if(!modal.open)modal.showModal();$('#detail').scrollTop=0;
}
$('form').onsubmit=e=>{e.preventDefault();const text=input.value;input.value='';send(text)};
for(const b of document.querySelectorAll('[data-panel]'))b.onclick=()=>panel(b.dataset.panel);
$('#close').onclick=()=>modal.close();
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const key={F1:'tip',F2:'rule',F3:'memory',F4:'ticket'}[e.key];if(key){e.preventDefault();panel(key)}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{draw(true);setTimeout(()=>draw(),140)},5400);
reset();
})();
