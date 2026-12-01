'use client';
import {useState} from 'react';

type Category={id:string;name:string};

export function Submission({
  categories,initialCategory
}:{categories:Category[];initialCategory:string}){
  const [status,setStatus]=useState('');
  const [sending,setSending]=useState(false);
  const [category,setCategory]=useState(initialCategory);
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
    <p>Suggest an official Sri Lankan website or creator account for review. Only checked, approved suggestions appear publicly.</p>
    <label>Channel or organisation name
      <input name="name" required minLength={2} maxLength={120} autoComplete="off" placeholder="Official name"/>
    </label>
    <label>Category
      <select name="category" required value={category} onChange={e=>setCategory(e.target.value)}>
        {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
    </label>
    <label>Official public HTTPS URL
      <input name="url" type="url" required maxLength={500}
        placeholder={category==='youtube'?'https://www.youtube.com/@creator':'https://example.lk'}
        pattern="https://.*"/>
    </label>
    {category==='youtube'&&<p className="table-notice">
      YouTube: please submit the <strong>channel profile URL</strong> (for example,
      <code> youtube.com/@creator</code> or <code>youtube.com/channel/UC…</code>),
      not an individual video, Shorts or livestream link. Legacy /c/ custom URLs are unsupported; use a channel ID or @handle.
    </p>}
    <label>Evidence / description
      <textarea name="description" required minLength={10} maxLength={1000}
        placeholder="Explain why the official source belongs in this directory."/>
    </label>
    <div className="bot-trap" aria-hidden="true"><label>Leave this empty
      <input name="website" type="text" tabIndex={-1} autoComplete="off"/>
    </label></div>
    <button type="submit" disabled={sending}>{sending?'Submitting…':'Submit for review'}</button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}
