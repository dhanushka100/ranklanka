'use client';
import {useState} from 'react';

export function Submission({categories}:{categories:{id:string;name:string}[]}){
  const [status,setStatus]=useState('');
  const [sending,setSending]=useState(false);
  return <form className="glass stack" onSubmit={async e=>{
    e.preventDefault();
    if(sending)return;
    const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus('Sending suggestion…');
    try{
      const response=await fetch('/api/submit',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data)
      });
      const message=await response.json().catch(()=>({message:''}));
      if(response.ok){
        setStatus(typeof message.message==='string'?message.message:'Submitted for review.');
        form.reset();
      }else{
        setStatus(typeof message.message==='string'&&message.message?message.message:'Submission is unavailable. Please try again.');
      }
    }catch{
      setStatus('Network error. Please check your connection and try again.');
    }finally{
      setSending(false);
    }
  }}>
    <p>Suggest a Sri Lankan site or creator for review. Suggestions are not automatically ranked or published.</p>
    <label>Name<input name="name" required minLength={2} maxLength={120} autoComplete="name"/></label>
    <label>Category<select name="category" required>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
    <label>Official public HTTPS URL<input name="url" type="url" required maxLength={500} placeholder="https://example.lk" pattern="https://.*"/></label>
    <label>Evidence / description<textarea name="description" required minLength={10} maxLength={1000} placeholder="Explain why this source belongs in the directory."/></label>
    <div className="bot-trap" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabIndex={-1} autoComplete="off"/></label></div>
    <button type="submit" disabled={sending}>{sending?'Submitting…':'Submit for review'}</button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}
