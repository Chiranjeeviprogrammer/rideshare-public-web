import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { publicApi } from '../api';

const email = 'chiranjeeviraj109@gmail.com';
const phone = '+917870503085';
const displayPhone = '+91 78705 03085';
const city = 'Noida, Uttar Pradesh';
const empty = {name:'',email:'',phone:'',category:'GENERAL_INQUIRY',subject:'',message:''};

export function ContactView(){
  const [form,setForm]=useState(empty);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [receipt,setReceipt]=useState<{number?:string}|null>(null);
  const edit=(key:keyof typeof empty,value:string)=>setForm(old=>({...old,[key]:value}));

  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    setError('');
    setReceipt(null);
    const values={...form,name:form.name.trim(),email:form.email.trim(),phone:form.phone.trim(),subject:form.subject.trim(),message:form.message.trim()};
    if(!values.name||!values.email||!values.subject||!values.message){
      setError('Please enter your name, email, subject and message.');
      return;
    }
    setBusy(true);
    try{
      const result=await publicApi.submitContact(values);
      const ref=result?.ticket?.ticketNumber||result?.ticketNumber;
      setReceipt({number:ref?String(ref):undefined});
      setForm(empty);
    }catch{
      setError('The form couldn’t send your message. Please use the email link on this page instead.');
    }finally{
      setBusy(false);
    }
  }

  return <section className="section contact-view">
    <div className="container">
      <div className="section-title-wrap"><p className="section-tag">Get in touch</p><h1 className="section-heading">Contact RideShare</h1><p className="section-desc">Send feedback, ask about the project, or get in touch about a partnership.</p></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%, 320px),1fr))',alignItems:'start',gap:'24px'}}>
        <div className="card-glass" style={{overflowWrap:'anywhere'}}>
          <h2 style={{fontSize:'1.35rem',marginBottom:'18px'}}>Direct contact</h2>
          <ul style={{listStyle:'none',display:'grid',gap:'16px'}}>
            <li><Mail size={18} aria-hidden style={{verticalAlign:'middle',marginRight:'8px'}} /><strong>Email</strong><br/><a href={'mailto:'+email}>{email}</a></li>
            <li><Phone size={18} aria-hidden style={{verticalAlign:'middle',marginRight:'8px'}} /><strong>Phone</strong><br/><a href={'tel:'+phone}>{displayPhone}</a></li>
            <li><MapPin size={18} aria-hidden style={{verticalAlign:'middle',marginRight:'8px'}} /><strong>Based in</strong><br/>{city}</li>
          </ul>
        </div>
        <div className="card-glass">
          <h2 style={{fontSize:'1.35rem',marginBottom:'16px'}}>Send a message</h2>
          <form onSubmit={send} className="launch-form">
            <div className="rs-form-row">
              <label className="form-label">Name<input className="form-input" value={form.name} onChange={e=>edit('name',e.target.value)} autoComplete="name" required /></label>
              <label className="form-label">Email<input className="form-input" type="email" value={form.email} onChange={e=>edit('email',e.target.value)} autoComplete="email" required /></label>
            </div>
            <div className="rs-form-row">
              <label className="form-label">Phone (optional)<input className="form-input" type="tel" value={form.phone} onChange={e=>edit('phone',e.target.value)} autoComplete="tel" /></label>
              <label className="form-label">Topic<select className="form-select" value={form.category} onChange={e=>edit('category',e.target.value)}>
                  <option value="GENERAL_INQUIRY">General inquiry</option><option value="DRIVER_ONBOARDING">Driver onboarding</option><option value="BOOKING_PAYMENT">Booking and payment</option><option value="SAFETY_COMPLAINT">Safety feedback</option><option value="PARTNERSHIP">Partnership</option>
                </select></label>
            </div>
            <label className="form-label">Subject<input className="form-input" value={form.subject} onChange={e=>edit('subject',e.target.value)} required /></label>
            <label className="form-label">Message<textarea className="form-textarea" rows={5} value={form.message} onChange={e=>edit('message',e.target.value)} required /></label>
            {error && <p className="launch-error" role="alert">{error}</p>}
            {receipt && <p className="launch-receipt" role="status"><CheckCircle size={18} aria-hidden /> Message received.{receipt.number?' Reference: '+receipt.number:''}</p>}
            <button className="btn btn-primary" disabled={busy} type="submit"><Send size={16} aria-hidden />{busy?'Sending…':'Send message'}</button>
          </form>
        </div>
      </div>
    </div>
  </section>;
}
