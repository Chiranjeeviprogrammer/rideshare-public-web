interface FooterProps { onNavigate: (view: string) => void; }
const links = {
  'Explore': [['how-it-works','How it works'], ['become-driver','For drivers'], ['about','About RideShare'], ['faqs','Help and FAQs'], ['contact','Contact']],
  'Policies': [['privacy','Privacy'], ['terms','Terms of service'], ['cancellation','Cancellation'], ['driver-terms','Driver terms']],
};
export function Footer({onNavigate}:FooterProps) {
  const base=import.meta.env.BASE_URL;
  return <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-col"><h4 className="footer-brand"><img src={base+'brand/rideshare-logo.png'} width="24" height="24" alt="" />RideShare</h4><p>Intercity carpooling for trips that are already planned.</p></div>
        {Object.entries(links).map(([title,rows])=><div key={title} className="footer-col"><h4>{title}</h4><ul className="footer-links">
          {rows.map(([view,label])=><li key={view}><a className="footer-link" href={'#'+view} onClick={e=>{e.preventDefault();onNavigate(view);window.scrollTo({top:0});}}>{label}</a></li>)}
        </ul></div>)}
        <div className="footer-col"><h4>Journal</h4><ul className="footer-links"><li><a className="footer-link" href={base+'guides/'}>All carpool guides</a></li><li><a className="footer-link" href={base+'guides/first-carpool/'}>Your first carpool</a></li></ul></div>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} RideShare</p><p>Pre-launch website</p></div>
    </div>
  </footer>;
}
