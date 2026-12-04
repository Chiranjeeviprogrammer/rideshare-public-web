import { useEffect, useState, type FormEvent } from 'react';
import { BookOpen, Car, Check, Clock3, MapPin, Search, Users } from 'lucide-react';
import { publicApi } from '../api';

type Ride = { id: string | number; origin?: string; destination?: string; pickupLocation?: string; dropoffLocation?: string; departureTime?: string; pricePerSeat?: number; fare?: number; availableSeats?: number };
const originOf = (r: Ride) => r.origin || r.pickupLocation || '';
const destinationOf = (r: Ride) => r.destination || r.dropoffLocation || '';
const localDate = (value?: string) => { const d = new Date(value || ''); return Number.isNaN(d.getTime()) ? '' : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const base = import.meta.env.BASE_URL;
const guides = [
  {slug:'first-carpool', topic:'For riders', time:'3 min read', title:'Your first carpool, without the guesswork', body:'What to check before choosing a seat and where to meet your driver.', icon:MapPin},
  {slug:'offer-spare-seats', topic:'For drivers', time:'3 min read', title:'Already driving? Make room for someone', body:'Set a clear pickup point, timing and seat count on a trip you already plan to take.', icon:Car},
  {slug:'splitting-trip-costs', topic:'Costs', time:'2 min read', title:'How sharing a ride can split the cost', body:'A simple example that shows what a shared cost means and what it doesn’t.', icon:Users},
];

export function HomeView({onNavigate}:{onNavigate:(view:string)=>void}) {
  const [people,setPeople]=useState(3);
  const [rides,setRides]=useState<Ride[]|null>(null);
  const [loadFailed,setLoadFailed]=useState(false);
  const [route,setRoute]=useState({from:'',to:'',date:''});
  const [search,setSearch]=useState<typeof route|null>(null);
  const [wl,setWl]=useState({name:'',email:'',city:'',role:'PASSENGER' as 'PASSENGER'|'DRIVER'});
  const [sending,setSending]=useState(false);
  const [receipt,setReceipt]=useState('');
  const [error,setError]=useState('');

  useEffect(()=>{
    let active=true;
    publicApi.getAvailableRides().then(value=>{
      if (!active) return;
      if (Array.isArray(value)) setRides(value);
      else setLoadFailed(true);
    }).catch(()=>{if(active)setLoadFailed(true);});
    return ()=>{active=false;};
  },[]);

  const jump = (id: string) => {
    const node = document.getElementById(id);
    node?.focus({preventScroll:true});
    node?.scrollIntoView({block:'start'});
  };
  const visibleRides=rides?.filter(ride=>!search || (
    originOf(ride).toLowerCase().includes(search.from.toLowerCase()) &&
    destinationOf(ride).toLowerCase().includes(search.to.toLowerCase()) &&
    (!search.date || search.date===localDate(ride.departureTime))
  )).slice(0,search?12:4) ?? [];

  async function join(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    setError('');
    setSending(true);
    try{
      const result=await publicApi.joinWaitlist({name:wl.name.trim()||undefined,email:wl.email.trim(),city:wl.city.trim()||undefined,role:wl.role,consent:true});
      setReceipt(result.message||'You’re on the waitlist. We’ll email you about launch.');
      setWl({name:'',email:'',city:'',role:'PASSENGER'});
    }catch{
      setError('We couldn’t save your signup right now. Please try again later.');
    }finally{
      setSending(false);
    }
  }

  return <div className="rs-launch">
    <section className="container launch-hero">
      <div className="launch-hero-copy">
        <p className="launch-kicker"><span /> Intercity carpooling · Pre-launch</p>
        <h1>Same direction.<br/><span>Better together.</span></h1>
        <p className="launch-lede">Find a seat on a trip someone is already taking, or share the empty seats in your car.</p>
        <div className="launch-actions">
          <button type="button" className="btn btn-primary" onClick={()=>jump('early-access')}>Join the waitlist</button>
          <button type="button" className="launch-text-action" onClick={()=>jump('ride-example')}>See how it works</button>
        </div>
        <p className="launch-caption">For passengers and drivers. No booking required.</p>
      </div>
      <figure className="launch-map">
        <img src={base+'route-illustration.svg'} alt="Two points connected by a shared trip route" width="490" height="340" />
        <figcaption><span><MapPin size={16} aria-hidden /> Your route, shared</span><span>Route illustration</span></figcaption>
      </figure>
    </section>

    <section className="launch-wash" id="ride-example" tabIndex={-1} aria-labelledby="example-title">
      <div className="container launch-pair">
        <div>
          <p className="launch-kicker">Try an example</p>
          <h2 id="example-title">One trip. A few less empty seats.</h2>
          <p className="launch-lede">Say you’re already driving from Noida to Agra. Someone headed the same way could take a spare seat. Try changing the number of travelers to see how an equal split would work.</p>
          <p className="launch-caption">Illustration only. Not a listed ride, quote, or pricing policy.</p>
        </div>
        <div className="launch-example">
          <div className="launch-example-top"><div><p className="launch-kicker">Example route</p><h3>Noida to Agra</h3></div><Car size={24} aria-hidden /></div>
          <div className="launch-example-cost"><span>Example trip cost</span><strong>₹900 total</strong></div>
          <fieldset className="launch-choices">
            <legend>People sharing the cost</legend>
            {[2,3,4].map(n=><label key={n}><input type="radio" name="people" checked={people===n} onChange={()=>setPeople(n)} /><span>{n} people</span></label>)}
          </fieldset>
          <div aria-live="polite" className="launch-result"><strong>₹{900/people}</strong><span>per person with an equal split</span></div>
        </div>
      </div>
    </section>

    <section className="container launch-section" aria-labelledby="guide-title">
      <div className="launch-heading-row"><div><p className="launch-kicker">The RideShare Journal</p><h2 id="guide-title">Good reads before the ride.</h2></div><a className="launch-text-action" href={base+'guides/'}>Explore all guides</a></div>
      <div className="launch-card-grid">
        {guides.map(({slug,topic,time,title,body,icon:Icon})=><article className="launch-guide" key={slug}>
          <div className="launch-guide-icon"><Icon size={23} aria-hidden /></div><p className="launch-guide-meta"><span>{topic}</span><span><Clock3 size={13} aria-hidden />{time}</span></p>
          <h3><a href={base+'guides/'+slug+'/'}>{title}</a></h3><p>{body}</p>
        </article>)}
      </div>
    </section>

    <section className="launch-wash" id="early-access" tabIndex={-1} aria-labelledby="waitlist-title">
      <div className="container launch-pair">
        <div><p className="launch-kicker">Early access</p><h2 id="waitlist-title">Get the launch update.</h2><p className="launch-lede">Tell us where you travel and whether you want to find or offer a seat. We’ll use your email for RideShare launch updates.</p></div>
        <div className="launch-example">
          {receipt ? <p className="launch-receipt" role="status"><Check size={20} aria-hidden /> {receipt}</p> :
            <form className="launch-form" onSubmit={join}>
              <label className="form-label">I’m interested in<select className="form-select" value={wl.role} onChange={e=>setWl({...wl,role:e.target.value as typeof wl.role})}><option value="PASSENGER">Finding a seat</option><option value="DRIVER">Offering spare seats</option></select></label>
              <div className="rs-form-row">
                <label className="form-label">Name (optional)<input className="form-input" autoComplete="name" value={wl.name} onChange={e=>setWl({...wl,name:e.target.value})} /></label>
                <label className="form-label">City (optional)<input className="form-input" autoComplete="address-level2" value={wl.city} onChange={e=>setWl({...wl,city:e.target.value})} /></label>
              </div>
              <label className="form-label">Email address<input type="email" required className="form-input" autoComplete="email" value={wl.email} onChange={e=>setWl({...wl,email:e.target.value})} /></label>
              {error && <p className="launch-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary" disabled={sending}>{sending?'Joining…':'Join the waitlist'}</button>
            </form>}
        </div>
      </div>
    </section>

    <section className="container launch-section" id="search-section" tabIndex={-1} aria-labelledby="route-title">
      <div className="launch-heading-row"><div><p className="launch-kicker">Route search</p><h2 id="route-title">Look for a planned ride.</h2></div><button type="button" className="launch-text-action" onClick={()=>onNavigate('become-driver')}>Already driving? Offer a seat</button></div>
      <div className="launch-example">
        <form className="rs-search-fields" onSubmit={e=>{e.preventDefault();setSearch({from:route.from.trim(),to:route.to.trim(),date:route.date});}}>
          <label className="form-label">From<input className="form-input" placeholder="Departure city" value={route.from} onChange={e=>setRoute({...route,from:e.target.value})} /></label>
          <label className="form-label">To<input className="form-input" placeholder="Destination city" value={route.to} onChange={e=>setRoute({...route,to:e.target.value})} /></label>
          <label className="form-label">Travel date<input className="form-input" type="date" value={route.date} onChange={e=>setRoute({...route,date:e.target.value})} /></label>
          <button type="submit" className="btn btn-secondary"><Search size={17} aria-hidden /> Search rides</button>
        </form>
        <div aria-live="polite" className="launch-ride-results">
          {loadFailed ? <p>Ride listings are temporarily unavailable. You can still explore the guides above.</p>:
            !rides ? <p>Checking ride availability…</p>:
            visibleRides.length===0 ? <p>{search?'No listed rides matched this search. Try a different city or date.':'No rides are listed right now.'}</p>:
            <ul className="launch-live-rides">{visibleRides.map(r=><li key={r.id}>
              <strong>{originOf(r)||'Pickup not shown'} to {destinationOf(r)||'Destination not shown'}</strong>
              <span>{typeof r.availableSeats==='number'?r.availableSeats+' seat(s) listed':'Seat count not shown'}{(r.pricePerSeat??r.fare)!=null?' · ₹'+(r.pricePerSeat??r.fare)+' per seat':''}</span>
            </li>)}</ul>}
        </div>
      </div>
      <p className="launch-caption"><BookOpen size={16} aria-hidden /> New to carpooling? <a href={base+'guides/first-carpool/'}>Read the first-ride guide</a>.</p>
    </section>
  </div>;
}
