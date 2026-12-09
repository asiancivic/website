const messageForm=document.getElementById('shared-message-form');
document.getElementById('community-form').style.display='none';
const messageList=document.getElementById('shared-message-list');
const labels={need:'寻求帮助',offer:'提供帮助',story:'分享经历'};
async function loadMessages(){
  try{const r=await fetch('/api/messages');if(!r.ok)throw Error();const data=await r.json();messageList.replaceChildren();
    if(!data.messages.length){messageList.textContent='还没有公开留言。';return;}
    for(const item of data.messages){const card=document.createElement('article');card.className='message-card';const title=document.createElement('strong');title.textContent=labels[item.kind]||'留言';const body=document.createElement('p');body.textContent=item.body;const date=document.createElement('small');date.textContent=item.created_at?.slice(0,10)||'';card.append(title,body,date);messageList.append(card);}
  }catch{messageList.textContent='留言暂时无法加载，请稍后再试。';}
}
messageForm.addEventListener('submit',async e=>{e.preventDefault();const status=document.getElementById('shared-message-status'),button=messageForm.querySelector('button');button.disabled=true;status.textContent='正在提交…';try{const r=await fetch('/api/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:messageForm.kind.value,body:messageForm.body.value})});const result=await r.json();if(!r.ok)throw Error(result.error||'提交失败');messageForm.reset();status.textContent='留言已收到，审核通过后会显示在这里。';}catch(err){status.textContent=err.message||'提交失败，请稍后重试。';}finally{button.disabled=false;}});
loadMessages();
