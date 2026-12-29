// A small dialogue tree around the ELIZA script. One gag in flight, no jobs.
function nightProducer(){
 const choices={
  duck:['Find a desk no wider than a paperback.','Put him in the chair.','Raise the chair.','Raise it again.','Replace the chair with three phone books.','Lower the microphone.','Explain to the duck that he’s on radio.','Wait for him to explain it to us.','Take his first call.','It’s the bath.','Ask whether the bath can hold.','Give the bath a moment.','Take the duck off hold.','Find out who’s been talking for the last 22 minutes.','Give the bath its own show.'],
  sock:['Book the left foot.','Find out who represents the right foot.','Get them both under one table.','Mic the floor.','Watch the right foot count us in.','Give the left foot a private moment.','Buy a box of Cinnamon Slop Crunch.','Let the lunch lady hear the take.','Offer her a drum kit.','Accept her decision to keep the carton.','Shoot the ad from six inches up.','Lose the voice-over.','Cut on the toe.','Roll the credits in pairs.','Put one sock in the wash and never see it again.'],
  town:['Set a place for the radio.','Find a chair with one short leg.','Mic the floor.','Ask Grandma to dance.','Wait.','Ask her again.','Leave room on her shoe.','Take the long way to the marina.','Put a bench where the lake can see it.','Find the girl who saved us a seat.','Ask if she remembers that night.','Let her finish.','Put the notebook away.','Move the radio over.','Sit.'],
  desk:['Write down the Director’s exact words.','Underline “what if”.','Find a pencil with an eraser.','Circle “we”.','Check who’s still in the building.','Put my own name in both boxes.','Ask the duck for a second opinion.','Record the silence in stereo.','Send the left channel to engineering.','Keep the right one for the documentary.','Make a cut exactly 22 minutes long.','Find out the title was a joke.','Go through the wastebasket for the other ten minutes.','Put the laugh back in.','Let the Director finish the sentence.']
 };
 let form=null,mode='';
 const ongoing=()=>form&&form.state==='OPEN';
 function reset(){form=null;mode=''}
 function answer(line,original,run,trace){
  mode='';
  const t=line.toLowerCase();
  const kidding=/\b(?:just kidding|i was (?:only )?(?:kidding|joking)|it was (?:only |just )?a joke|i was just kidding|i'?m kidding|it'?s a joke|its a joke)\b/.test(t);
  const starting=/\bwhat if we .+/.test(t)||/\b(?:15|fifteen) point project\b/.test(t)||/^hear me out$/.test(t);
  const say=(step,out)=>{trace.push('NIGHT DESK   /   '+step);mode=step;return out};
  if(t==='what if we')return say('unfinished','The printer’s waiting for the rest of that sentence, Director.');
  if(ongoing()&&/^(?:stop|stop it|cancel|cancel it|scrap it|drop it|kill it|never mind|nevermind|forget it|no more|stop the presses|stop printing)$/.test(t)){
   form.state='CANCELLED';
   return say('cancel','Stopped. I’ve turned the paper over. You were saying?');
  }
  if(ongoing()&&/^(?:wait|hang on|hold on|pause)$/.test(t))return say('pause','*One finger stays on the page.* Go ahead.');
  if(starting||(!form&&kidding&&!/\b22\b/.test(t))){
   const variant=/\bduck\b/.test(t)?'duck':/\b(?:socks?|polka|cinnamon)\b/.test(t)?'sock':/\b(?:belle river|louise|grandma)\b/.test(t)?'town':'desk';
   const native=run(t==='hear me out'?'what if we gave the duck a desk':starting?line:'just kidding');
   const kind=t==='hear me out'?'duck':variant;
   form={title:t==='hear me out'?'What if we gave the duck a desk?':original.trim(),kind,state:'OPEN',lines:choices[kind],joke:kidding};
   if(kidding&&/\bkeep going\b/.test(t))return say('continue','I heard “just kidding”. Then I heard “keep going”.\nYou can see how I ended up with a staff.');
   return say('brief',native);
  }
  if(!ongoing())return null;
  if(kidding){
   if(form.joke)return say('twice','I know. You’ve told me twice. That’s a recurring bit.');
   form.joke=true;
   return say('comedy','I know. That’s why I ticked COMEDY on all fifteen forms.');
  }
  if(/^(?:where were we|back to the project|back to the joke|what was i saying|resume)$/.test(t)){
   return say('return','You said “'+form.title+'”\nI’d got as far as “'+form.lines[form.index||0]+'”');
  }
  if(/^(?:15|fifteen|why 15|why fifteen|all fifteen|all 15|why so many|fifteen forms|15 forms)$/.test(t)){
   return say('count','There were sixteen. I cut “Establish whether this was serious” for time.');
  }
  if(/^(?:how wide|about )?(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s*(?:inch(?:es)?|in|cm|centimetres|feet|mm|["″])$/.test(t)&&form.kind==='duck'){
   form.width=original.trim();return say('measure','Lovely. And the duck?');
  }
  if(/^(?:ask the intern|ask intern|intern)$/.test(t))return say('intern','The intern has eaten the carbon copy.');
  if(/^(?:ask the engineer|ask engineer|engineer)$/.test(t))return say('engineer','“Did you want fifteen in mono or thirty in stereo?”');
  if(/^(?:i dare you|keep going|go on|go|next|continue|more|and then|next item|proceed|first item|what else|next step)$/.test(t)){
   const n=(form.index??-1)+1;
   form.index=n;
   if(n===14)form.state='FILED';
   return say('read',String(n+1).padStart(2,'0')+' / 15   '+form.lines[n]);
  }
  if(/^(?:skip to the end|the punchline|punchline|finish it|wrap it up|last one|last item|number 15)$/.test(t)){
   form.state='FILED';form.index=14;return say('finish','15 / 15   '+form.lines[14]);
  }
  if(/^(?:lol|haha|hahaha|lmao|😂|🤣)$/.test(t))return say('laugh','There. That was the sound I was after.\nWe can probably lose the other fourteen.');
  return null;
 }
 function suggestions(){
  if(!ongoing()||!mode)return null;
  if(mode==='pause')return [['Resume','Where were we?'],['Drop it','Drop it']];
  if(mode==='brief'&&!form.joke)return [['I was kidding','I was kidding!'],['Go on','Go on'],['Stop','Stop']];
  if(mode==='comedy')return [['Fifteen?!','Fifteen?!'],['Ask engineer','Ask engineer'],['Cancel','Cancel it']];
  if(mode==='count')return [['Ask intern','Ask intern'],['Ask engineer','Ask engineer'],['Keep going','Keep going']];
  return [['Next','Next'],['Last item','Last item'],['Stop','Stop']];
 }
 function ticket(){
  if(!form)return 'The printer is empty.\n\nTry “What if we gave the duck a desk?” or start with “What if we…” and make up your own.';
  const count=String(form.state==='FILED'?15:(form.index??-1)+1).padStart(2,'0');
  return ['DECKWAVE.FM  /  BELLE RIVER','FORM 603-B     '+form.state,'─'.repeat(25),'“'+form.title+'”','',form.joke?'☒ COMEDY    ☐ CAPITAL EXPENSE':'☐ COMEDY    ☒ CAPITAL EXPENSE',...(form.width?['Desk width  '+form.width]:[]),'Read aloud  '+count+' / 15','─'.repeat(25),...form.lines.map((s,i)=>String(i+1).padStart(2,'0')+'  '+s),'─'.repeat(25),'Signed   A. Bell','Copies   1   /   Ducks   1'].join('\n');
 }
 return {reset,answer,suggestions,ticket,get state(){return form?.state},get prop(){return form?.kind==='duck'&&form.state==='FILED'?'duck':ongoing()?'form':''}};
}
