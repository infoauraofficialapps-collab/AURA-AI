const form=document.querySelector('#composer');
const input=document.querySelector('#prompt');
const chat=document.querySelector('#chat');
const welcome=document.querySelector('#welcome');
const send=document.querySelector('#send');
let history=[];

function addMessage(role,text){
  welcome.hidden=true;
  const row=document.createElement('div');
  row.className='message '+(role==='user'?'user':'assistant');
  const avatar=document.createElement('div'); avatar.className='avatar'; avatar.textContent=role==='user'?'আপনি':'B';
  const bubble=document.createElement('div'); bubble.className='bubble'; bubble.textContent=text;
  row.append(avatar,bubble); chat.append(row); window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
  return bubble;
}
async function ask(text){
  history.push({role:'user',content:text});
  addMessage('user',text);
  const bubble=addMessage('assistant','উত্তর তৈরি হচ্ছে…');
  send.disabled=true;
  try{
    const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history})});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||'অনুরোধ সম্পন্ন হয়নি');
    bubble.textContent=data.reply;
    history.push({role:'assistant',content:data.reply});
  }catch(err){bubble.textContent=err.message+' আপনার Cloudflare AI সেটআপ ও দৈনিক সীমা পরীক্ষা করুন।';}
  finally{send.disabled=false;input.focus();}
}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';ask(text);});
document.querySelector('#newChat').addEventListener('click',()=>{history=[];chat.innerHTML='';welcome.hidden=false;input.focus();});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.prompt)));
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
