import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, Award, Bath, BedDouble, Building2, Check, ChevronDown, CircleDollarSign,
  Clock3, HardHat, Mail, MapPin, Menu, MessageCircle, Phone,
  Play, Quote, Search, ShieldCheck, Square, Star, X
} from 'lucide-react'
import './App.css'

const HeroScene = lazy(() => import('./HeroScene.jsx'))
const IntroBuildScene = lazy(() => import('./IntroBuildScene.jsx'))

const BRAND = 'KS Construction & Real Estate'
const PHONE = '+91 63816 70439'
const WHATSAPP = '916381670439'
const EMAIL = 'hello@ksconstruction.com'

const image = (id, w = 1600, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`

const properties = [
  { id:'aurum-villa', name:'Aurum Skyline Villa', type:'Villas', location:'Whitefield, Bengaluru', price:'₹4.8 Cr', budget:480, area:'4,850', beds:'5', status:'Ready to Move', image:image('photo-1600607687939-ce8a6c25118c'), gallery:[image('photo-1600607687939-ce8a6c25118c'),image('photo-1600566753086-00f18fb6b3ea'),image('photo-1600585154340-be6161a56a0c')], description:'A private contemporary villa shaped around light, landscape and effortless indoor-outdoor living.' },
  { id:'eden-apartment', name:'Eden Park Residences', type:'Apartments', location:'Koramangala, Bengaluru', price:'₹2.25 Cr', budget:225, area:'2,180', beds:'3', status:'Ready to Move', image:image('photo-1545324418-cc1a3fa10c00'), gallery:[image('photo-1545324418-cc1a3fa10c00'),image('photo-1600607687920-4e2a09cf159d'),image('photo-1600566753190-17f0baa2a6c3')], description:'Elevated urban residences with generous rooms, private decks and curated resident amenities.' },
  { id:'terra-estates', name:'Terra Garden Plots', type:'Residential Plots', location:'Sarjapur Road, Bengaluru', price:'₹1.65 Cr', budget:165, area:'3,600', beds:'—', status:'Ready to Move', image:image('photo-1500530855697-b586d89ba3ee'), gallery:[image('photo-1500530855697-b586d89ba3ee'),image('photo-1500382017468-9049fed747ef')], description:'A low-density plotted community with wide avenues, landscaped greens and clear titles.' },
  { id:'axis-commercial', name:'Axis Commercial Centre', type:'Commercial Properties', location:'MG Road, Bengaluru', price:'₹6.2 Cr', budget:620, area:'5,400', beds:'—', status:'Under Construction', image:image('photo-1486406146926-c627a92ad1ab'), gallery:[image('photo-1486406146926-c627a92ad1ab'),image('photo-1497366754035-f200968a6e72')], description:'Future-ready Grade-A commercial space with premium frontage and flexible floorplates.' },
  { id:'monarch-villa', name:'Monarch Courtyard Villa', type:'Villas', location:'Jayanagar, Bengaluru', price:'₹3.95 Cr', budget:395, area:'4,100', beds:'4', status:'Under Construction', image:image('photo-1600047509807-ba8f99d2cdde'), gallery:[image('photo-1600047509807-ba8f99d2cdde'),image('photo-1600210492486-724fe5c67fb0')], description:'A serene courtyard-led villa blending warm natural materials with modern architecture.' },
]

const projects = [
  { id:'northstar', name:'Northstar Corporate House', location:'MG Road, Bengaluru', status:'Completed', image:image('photo-1486406146926-c627a92ad1ab'), year:'2025', type:'Commercial', description:'A refined commercial landmark with efficient floor plates and a high-performance façade.' },
  { id:'haven', name:'Haven Residential Enclave', location:'Sarjapur, Bengaluru', status:'Ongoing', image:image('photo-1600585154340-be6161a56a0c'), year:'2026', type:'Residential', description:'A thoughtfully planned residential community centered on landscape and community spaces.' },
  { id:'atelier', name:'The Atelier', location:'Indiranagar, Bengaluru', status:'Completed', image:image('photo-1600210492486-724fe5c67fb0'), year:'2024', type:'Interior', description:'A bespoke workplace interior balancing craftsmanship, acoustic comfort and natural light.' },
]

const services = [
  { name:'Residential Construction', text:'Custom homes built with disciplined engineering and refined detailing.', image:image('photo-1600585154340-be6161a56a0c') },
  { name:'Commercial Construction', text:'High-performance workplaces and retail spaces delivered for lasting value.', image:image('photo-1486406146926-c627a92ad1ab') },
  { name:'House Planning', text:'Context-led architecture and efficient plans tailored to how you live.', image:image('photo-1503387762-592deb58ef4e') },
  { name:'Interior Design', text:'Timeless interiors defined by material, proportion and natural light.', image:image('photo-1600210492486-724fe5c67fb0') },
  { name:'Renovation', text:'Sensitive transformations that add utility, beauty and enduring value.', image:image('photo-1586023492125-27b2c045efd7') },
  { name:'Turnkey Construction', text:'One accountable team managing every phase from concept to handover.', image:image('photo-1503387762-592deb58ef4e') },
]

const packages = [
  { name:'Basic', price:'₹1,699', text:'A strong, practical foundation for quality residential construction.', features:['Standard architectural plan','Quality tested materials','Structural consultation','Project progress updates'] },
  { name:'Premium', price:'₹2,499', text:'Enhanced finishes and specialist support for elevated everyday living.', features:['Custom architectural planning','Premium specifications','Dedicated project manager','Interior concept package'], featured:true },
  { name:'Luxury', price:'₹3,499', text:'Bespoke craftsmanship and concierge-level delivery for landmark homes.', features:['Bespoke design development','Luxury material palette','Premium interior detailing','End-to-end turnkey support'] },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top:0, behavior:'instant' }) }, [pathname])
  return null
}

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | ${BRAND}`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.name='description'; document.head.appendChild(meta) }
    meta.content = description
  }, [title, description])
  return null
}

function Logo({ light=false }) {
  return <Link className={`brand ${light?'brand-light':''}`} to="/" aria-label={`${BRAND} home`}>
    <span className="brand-mark">KS</span><span className="brand-name">KS <small>Construction & Real Estate</small></span>
  </Link>
}

function Navbar() {
  const [open,setOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const location=useLocation()
  useEffect(()=>{const check=()=>setScrolled(window.scrollY>22);check();window.addEventListener('scroll',check,{passive:true});return()=>window.removeEventListener('scroll',check)},[])
  const links=[['/','Home'],['/about','About Us'],['/services','Construction Services'],['/properties','Properties'],['/projects','Projects'],['/contact','Contact']]
  return <header className={`navbar ${location.pathname==='/'&&!scrolled?'navbar-home':'navbar-glass'}`}>
    <div className="nav-inner"><Logo/>
      <button className="menu-btn" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav-links open':'nav-links'}>
        {links.map(([to,label])=> <NavLink key={to} to={to} onClick={()=>setOpen(false)}>{label}</NavLink>)}
        <Link className="nav-cta" to="/contact" onClick={()=>setOpen(false)}>Get Free Quote <ArrowRight size={15}/></Link>
        <a className="nav-whatsapp" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${PHONE}`}><MessageCircle size={17}/><span>{PHONE}</span></a>
      </nav>
    </div>
  </header>
}

function SectionHead({ eyebrow,title,text,dark=false }) {
  return <div className={`section-head ${dark?'dark':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text&&<p>{text}</p>}</div>
}

function Reveal({children,className=''}) {
  return <motion.div className={`cinematic-reveal ${className}`} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65}}>{children}</motion.div>
}

function AnimatedNumber({value,suffix=''}) {
  const [current,setCurrent]=useState(0)
  const element=useRef(null)
  useEffect(()=>{
    let frame
    let started=false
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting||started)return
      started=true
      const start=performance.now()
      const tick=now=>{
        const progress=Math.min((now-start)/1350,1)
        const eased=1-Math.pow(1-progress,3)
        setCurrent(Math.round(value*eased))
        if(progress<1)frame=requestAnimationFrame(tick)
      }
      frame=requestAnimationFrame(tick)
    },{threshold:.5})
    if(element.current)observer.observe(element.current)
    return()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame)}
  },[value])
  return <strong ref={element}>{current}{suffix}</strong>
}

function Home() {
  const filmRef=useRef(null)
  const [filmPlaying,setFilmPlaying]=useState(true)
  useLayoutEffect(() => {
    let context
    let cancelled = false
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, scrollModule]) => {
      if (cancelled) return
      const gsap = gsapModule.default
      gsap.registerPlugin(scrollModule.ScrollTrigger)
      context = gsap.context(() => {
        gsap.to('.hero-slides', { yPercent: 13, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 } })
        gsap.to('.about-image img', { yPercent: -5, ease: 'none', scrollTrigger: { trigger: '.about-preview', start: 'top bottom', end: 'bottom top', scrub: .7 } })
      })
    })
    return () => { cancelled = true; context?.revert() }
  }, [])
  const heroSlides = [
    image('photo-1600607687939-ce8a6c25118c', 2000, 1200),
    image('photo-1600585154340-be6161a56a0c', 2000, 1200),
    image('photo-1600210492486-724fe5c67fb0', 2000, 1200),
    image('photo-1486406146926-c627a92ad1ab', 2000, 1200),
  ]
  const [activeSlide, setActiveSlide] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % heroSlides.length), 3000)
    return () => window.clearInterval(timer)
  }, [heroSlides.length])
  return <>
    <PageMeta title="Home" description="Premium construction and real estate solutions in Bengaluru."/>
    <section className="hero hero-video">
      <div className="hero-slides" aria-hidden="true">{heroSlides.map((src, index) => <img key={src} src={src} alt="" className={`hero-slide ${activeSlide === index ? 'is-active' : ''}`} />)}</div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-orbit orbit-one" aria-hidden="true" />
      <div className="hero-orbit orbit-two" aria-hidden="true" />
      <div className="hero-model-shell" aria-label="Interactive 3D architectural villa model"><Suspense fallback={<div className="model-loading"/>}><HeroScene/></Suspense></div>
      <div className="hero-content">
        <motion.span initial={{opacity:0}} animate={{opacity:1}} className="hero-kicker">Architecture • Construction • Real Estate</motion.span>
        <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>Building Dreams.<br/><em>Creating Legacies.</em></motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>Luxury Construction. Premium Properties. Timeless Architecture.</motion.p>
        <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.5}}>
          <Link className="btn btn-gold" to="/properties">Explore Properties <ArrowRight size={18}/></Link>
          <Link className="btn btn-outline" to="/services">Discover Our Services</Link>
          <Link className="btn btn-hero-whatsapp" to="/contact">Get Free Quote <ArrowRight size={18}/></Link>
        </motion.div>
        <motion.div className="hero-cinema-card" initial={{opacity:0,y:18,filter:'blur(5px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{delay:.75,duration:.8}}>
          <div className="hero-film-frame"><video ref={filmRef} autoPlay muted loop playsInline preload="metadata" poster={heroSlides[0]} onPlay={()=>setFilmPlaying(true)} onPause={()=>setFilmPlaying(false)} aria-label="Cinematic construction timelapse of a city landmark"><source src="https://videos.pexels.com/video-files/5349086/5349086-hd_1920_1080_30fps.mp4" type="video/mp4"/></video><span className="film-stamp">KS / ARCHIVE 01 · CINEMATIC FILM</span><button className="film-toggle" type="button" onClick={()=>{const video=filmRef.current;if(!video)return;if(video.paused)video.play();else video.pause()}} aria-label={filmPlaying?'Pause cinematic video':'Play cinematic video'}>{filmPlaying?<span>Ⅱ</span>:<Play size={16} fill="currentColor"/>}</button></div>
          <div className="hero-film-caption"><span>FROM FOUNDATION TO LANDMARK</span><strong>Crafted to stand apart.</strong><Link to="/projects" aria-label="Explore our architectural projects"><ArrowRight size={18}/></Link></div>
        </motion.div>
      </div>
      <div className="hero-index"><span>KS / 2026</span><i/><span>BUILT FOR WHAT’S NEXT</span></div>
      <div className="hero-slide-controls" aria-label="Choose hero image">{heroSlides.map((_, index) => <button key={index} className={activeSlide === index ? 'is-active' : ''} onClick={() => setActiveSlide(index)} aria-label={`Show image ${index + 1}`} aria-pressed={activeSlide === index}/>)}</div>
    </section>

    <section className="trust-strip"><div><AnimatedNumber value={18} suffix="+"/><span>Years of expertise</span></div><div><AnimatedNumber value={120}/><span>Projects delivered</span></div><div><AnimatedNumber value={11}/><span>Active developments</span></div><div><AnimatedNumber value={98} suffix="%"/><span>Client satisfaction</span></div></section>

    <section className="section about-preview">
      <Reveal className="about-image"><img src={image('photo-1600566753086-00f18fb6b3ea')} alt="Contemporary KS construction residence"/><div className="experience-badge"><strong>18</strong><span>Years of<br/>excellence</span></div></Reveal>
      <Reveal><SectionHead eyebrow="About KS" title="Where vision meets enduring value." text="KS Construction & Real Estate brings architecture, construction and property advisory together under one trusted brand."/>
        <div className="feature-lines"><div><HardHat/><p><strong>Construction expertise</strong><span>Precision-led delivery across residential and commercial projects.</span></p></div><div><Building2/><p><strong>Real estate expertise</strong><span>Curated properties selected for quality, location and investment potential.</span></p></div></div>
        <Link className="text-link" to="/about">Discover our story <ArrowRight size={17}/></Link>
      </Reveal>
    </section>

    <section className="section services-preview"><SectionHead eyebrow="What we do" title="Integrated expertise. Exceptional outcomes." text="From the first drawing to the final handover, every detail is managed with care."/>
      <div className="service-grid">{services.slice(0,3).map((s,i)=><Reveal className="service-card" key={s.name}><img src={s.image} alt={s.name}/><span>0{i+1}</span><h3>{s.name}</h3><p>{s.text}</p><Link to="/services">Explore <ArrowRight size={16}/></Link></Reveal>)}</div>
    </section>

    <section className="section featured-properties"><SectionHead eyebrow="Curated properties" title="Addresses worth investing in."/><div className="property-grid">{properties.slice(0,3).map(p=><PropertyCard property={p} key={p.id}/>)}</div><Link className="btn btn-dark center-btn" to="/properties">View All Properties</Link></section>

    <Packages/>
    <SignatureCTA/>
    <Testimonials/>
  </>
}

function About() {
  return <><PageMeta title="About Us" description="Learn about KS Construction & Real Estate expertise, mission and vision."/><PageHero title="Built on trust. Driven by vision." subtitle="Our story" image={image('photo-1497366754035-f200968a6e72',1800,800)}/>
    <section className="section about-story"><Reveal className="about-story-image"><img src={image('photo-1600607687939-ce8a6c25118c',1100,1200)} alt="Contemporary residence designed around natural light"/><span>KS / BUILT WITH PURPOSE</span></Reveal><Reveal className="about-story-copy"><SectionHead eyebrow="About KS" title="One team. Every detail. A place that feels like yours." text="We bring construction knowledge and real estate perspective together, making each step from first conversation to final handover easier to understand and trust."/><div className="about-story-points"><div><span>01</span><p><strong>Listen before we build</strong>Every project starts with your priorities, place, and plans.</p></div><div><span>02</span><p><strong>Make the process clear</strong>Defined scope, considered choices, and consistent updates.</p></div><div><span>03</span><p><strong>Build for the long view</strong>Practical spaces shaped to hold their value and feel timeless.</p></div></div><Link className="btn btn-gold" to="/contact">Meet the KS team <ArrowRight size={17}/></Link></Reveal></section>
    <section className="section about-principles"><SectionHead eyebrow="The KS difference" title="Good spaces begin with good decisions." text="We bring practical planning, clear communication, and thoughtful execution together at every stage."/><div className="principle-grid"><Reveal><span>01</span><ShieldCheck/><h3>Clarity at every step</h3><p>Scope, decisions, and progress stay visible from the first conversation through handover.</p></Reveal><Reveal><span>02</span><HardHat/><h3>Craft with discipline</h3><p>Design intent and site execution work together to create spaces made for everyday use.</p></Reveal><Reveal><span>03</span><Building2/><h3>One connected view</h3><p>Construction and property guidance sit under one team, so each choice supports the larger plan.</p></Reveal></div></section>
    <section className="dark-section"><div className="section stats-section"><div><span>18+</span><p>Years of combined experience</p></div><div><span>120+</span><p>Completed projects</p></div><div><span>₹850 Cr</span><p>Real estate transacted</p></div><div><span>98%</span><p>Client referral rate</p></div></div></section>
  </>
}

function PageHero({title,subtitle,image}) { return <section className="page-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(5,10,18,.91) 0%,rgba(5,10,18,.63) 46%,rgba(5,10,18,.18) 100%),url(${image})`}}><div className="page-hero-inner"><div className="page-hero-copy"><span>{subtitle}</span><h1>{title}</h1><p>Thoughtful design. Trusted execution. Built around what matters to you.</p><div className="page-hero-actions"><Link className="btn btn-gold" to="/contact">Start a conversation <ArrowRight size={17}/></Link><span className="page-hero-location"><MapPin size={15}/> Bengaluru, India</span></div></div><div className="page-hero-caption"><i/> KS CONSTRUCTION & REAL ESTATE <b>01 / 06</b></div></div></section> }

function ServicesPage() {
  return <><PageMeta title="Construction Services" description="Residential, commercial, planning, interiors and turnkey construction services."/><PageHero title="Construction, considered from every angle." subtitle="Construction services" image={image('photo-1503387762-592deb58ef4e',1800,800)}/>
    <section className="section"><SectionHead eyebrow="Our services" title="Craft, coordination and accountability." text="Choose a focused service or bring us in as your single partner from planning to handover."/><div className="service-page-grid">{services.map((s,i)=><Reveal className="service-detail" key={s.name}><div className="service-detail-image"><img src={s.image} alt={s.name}/><span>0{i+1} / 06</span></div><h3>{s.name}</h3><p>{s.text}</p><Link className="btn btn-outline-dark" to="/contact">Discuss this service <ArrowRight size={16}/></Link></Reveal>)}</div></section>
    <section className="section process-section"><SectionHead eyebrow="How we work" title="A considered path from idea to keys."/><div className="process-grid">{[['01','Discover','Understand your priorities, site, and investment goals.'],['02','Design','Develop a clear plan, material direction, and agreed scope.'],['03','Deliver','Coordinate the build with regular updates and quality reviews.'],['04','Handover','Complete the details and help you move into what comes next.']].map(([number,title,text])=><Reveal key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></section>
  </>
}

function PropertyCard({property}) {
  const wa=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello, I'm interested in ${property.name}`)}`
  return <motion.article className="property-card" whileHover={{y:-6}}><Link className="property-image" to={`/properties/${property.id}`}><img src={property.image} alt={property.name}/><span className="status">{property.status}</span></Link><div className="property-card-body"><div className="property-meta"><span>{property.type}</span><strong>{property.price}</strong></div><h3><Link to={`/properties/${property.id}`}>{property.name}</Link></h3><p className="location"><MapPin size={15}/>{property.location}</p><div className="property-specs">{property.beds!=='—'&&<span><BedDouble size={16}/>{property.beds} Beds</span>}<span><Bath size={16}/>{property.beds==='—'?'N/A':'3 Baths'}</span><span><Square size={16}/>{property.area} sq.ft.</span></div><div className="card-actions"><Link className="text-link" to={`/properties/${property.id}`}>View Details <ArrowRight size={16}/></Link><a className="whatsapp-mini" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/>WhatsApp</a></div></div></motion.article>
}

function PropertiesPage() {
  const [type,setType]=useState('All')
  const [location,setLocation]=useState('All')
  const [budget,setBudget]=useState('All')
  const [search,setSearch]=useState('')
  const filtered=useMemo(()=>properties.filter(p=>(type==='All'||p.type===type)&&(location==='All'||p.location.includes(location))&&(budget==='All'||(budget==='Under ₹2 Cr'?p.budget<200:budget==='₹2–4 Cr'?p.budget>=200&&p.budget<400:p.budget>=400))&&(`${p.name} ${p.location}`.toLowerCase().includes(search.toLowerCase()))),[type,location,budget,search])
  return <><PageMeta title="Properties" description="Explore premium villas, apartments, plots and commercial properties."/><PageHero title="Exceptional properties. Considered investments." subtitle="Real estate" image={image('photo-1600607687939-ce8a6c25118c',1800,800)}/>
    <section className="section property-collection"><div className="collection-heading"><SectionHead eyebrow="The KS collection" title="Find an address that fits your ambition." text="Explore a considered selection of homes, plots and commercial spaces across Bengaluru."/><div className="collection-aside"><strong>Curated for living.</strong><span>Selected for location, long-term value, and the way you want to live.</span></div></div>
      <div className="filters"><label><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search property or location"/></label><select value={type} onChange={e=>setType(e.target.value)}><option>All</option>{['Villas','Apartments','Residential Plots','Commercial Properties'].map(x=><option key={x}>{x}</option>)}</select><select value={location} onChange={e=>setLocation(e.target.value)}><option>All</option>{['Whitefield','Koramangala','Sarjapur Road','MG Road','Jayanagar'].map(x=><option key={x}>{x}</option>)}</select><select value={budget} onChange={e=>setBudget(e.target.value)}><option>All</option><option>Under ₹2 Cr</option><option>₹2–4 Cr</option><option>Above ₹4 Cr</option></select></div>
      <div className="collection-result"><span><i/> AVAILABLE COLLECTION</span><strong>{filtered.length.toString().padStart(2,'0')} <small>properties</small></strong></div>
      {filtered.length?<div className="property-grid">{filtered.map(p=><PropertyCard property={p} key={p.id}/>)}</div>:<div className="empty-state"><Search/><h3>No properties found</h3><p>Try adjusting your filters.</p></div>}
    </section>
  </>
}

function PropertyDetails() {
  const {id}=useParams(); const p=properties.find(x=>x.id===id)
  if(!p) return <Empty title="Property unavailable" text="This listing may have moved or is no longer available."/>
  return <><PageMeta title={p.name} description={p.description}/><section className="detail-gallery">{p.gallery.map((g,i)=><img key={g} className={i===0?'main':''} src={g} alt={`${p.name} view ${i+1}`}/>)}</section>
    <section className="section detail-layout"><div><span className="eyebrow">{p.type}</span><h1>{p.name}</h1><p className="location"><MapPin size={16}/>{p.location}</p><h2>Overview</h2><p>{p.description} Crafted for comfort and designed for long-term value, the property combines considered planning with a refined material palette.</p><h2>Amenities</h2><div className="amenities">{['Landscaped surroundings','24/7 security','Reserved parking','Power backup','Premium fixtures','Community spaces'].map(x=><span key={x}><Check/> {x}</span>)}</div></div>
      <aside className="detail-side"><div><span>Asking price</span><strong>{p.price}</strong><dl><dt>Area</dt><dd>{p.area} sq.ft.</dd><dt>Status</dt><dd>{p.status}</dd><dt>Location</dt><dd>{p.location}</dd></dl></div><SiteVisitForm property={p.name}/></aside>
    </section>
  </>
}

function ProjectsPage() {
  const [filter,setFilter]=useState('All')
  const visible=filter==='All'?projects:projects.filter(p=>p.status===filter)
  return <><PageMeta title="Projects" description="Explore completed and ongoing KS construction projects."/><PageHero title="Landmarks shaped by purpose." subtitle="Our projects" image={image('photo-1486406146926-c627a92ad1ab',1800,800)}/><section className="section projects-showcase"><div className="projects-heading"><SectionHead eyebrow="Selected work / 2024 to 2026" title="Places made to matter." text="A selection of spaces where thoughtful planning meets the confidence of careful delivery."/><div className="project-count"><strong>0{projects.length}</strong><span>FEATURED<br/>PROJECTS</span></div></div><div className="project-filters" aria-label="Filter projects">{['All','Completed','Ongoing'].map(item=><button type="button" className={filter===item?'active':''} key={item} onClick={()=>setFilter(item)}>{item}<span>{item==='All'?projects.length:projects.filter(p=>p.status===item).length.toString().padStart(2,'0')}</span></button>)}</div><div className="project-grid">{visible.map((proj,i)=><Reveal className={`project-card project-card-${i+1}`} key={proj.id}><Link to={`/projects/${proj.id}`}><img src={proj.image} alt={proj.name}/><span className={`project-status ${proj.status==='Ongoing'?'ongoing':''}`}>{proj.status}</span><span className="project-open"><ArrowRight/></span></Link><div><span>{proj.type} <i/> {proj.year}</span><h3><Link to={`/projects/${proj.id}`}>{proj.name}</Link></h3><p><MapPin size={15}/>{proj.location}</p></div></Reveal>)}</div></section><SignatureCTA/></>
}
function ProjectDetails() {
  const {id}=useParams(); const p=projects.find(x=>x.id===id)
  if(!p) return <Empty title="Project unavailable" text="This project may have moved or is no longer available."/>
  return <><PageMeta title={p.name} description={p.description}/><PageHero title={p.name} subtitle={`${p.status} project`} image={p.image}/><section className="section split-content"><Reveal><SectionHead eyebrow={p.type} title="Project overview." text={p.description}/></Reveal><Reveal className="project-facts"><div><span>Location</span><strong>{p.location}</strong></div><div><span>Year</span><strong>{p.year}</strong></div><div><span>Status</span><strong>{p.status}</strong></div></Reveal></section></>
}

function Packages() {
  return <section className="section packages"><SectionHead eyebrow="Construction packages" title="Transparent packages. Clear scope." text="Sample starting prices; final scope and pricing are customized after consultation."/>{/* eslint-disable-next */}
    <div className="package-grid">{packages.map(p=><article className={`package-card ${p.featured?'featured':''}`} key={p.name}>{p.featured&&<span className="popular">Most selected</span>}<h3>{p.name}</h3><p>Starting from</p><strong>{p.price}<small>/sq.ft.</small></strong><div>{p.features.map(f=><span key={f}><Check/> {f}</span>)}</div><Link className="btn btn-gold" to="/contact">Request Quote</Link></article>)}</div>
  </section>
}

function SignatureCTA() {
  return <section className="signature-cta" style={{'--cta-image':`url(${image('photo-1600047509807-ba8f99d2cdde',1800,900)})`}}>
    <div className="signature-cta-inner"><span className="eyebrow">From first sketch to final key</span><h2>Your next chapter<br/><em>starts with a conversation.</em></h2><p>Share your vision with KS. We’ll help you shape the right next step.</p><Link className="btn btn-gold" to="/contact">Plan your project <ArrowRight size={18}/></Link></div>
    <span className="signature-cta-mark">KS / BENGALURU</span>
  </section>
}

function Testimonials() {
  const reviews=[
    {name:'Arjun & Meera Rao',text:'KS brought clarity to every stage of our home. The team was responsive, transparent and meticulous about quality.',role:'Custom residence client'},
    {name:'Vikram Nair',text:'A genuinely integrated experience—from property selection to due diligence. We felt informed and well represented.',role:'Real estate client'},
  ]
  return <section className="testimonial-section"><div className="section"><SectionHead eyebrow="Client perspectives" title="Trusted relationships, lasting results."/><p className="sample-note">Sample testimonial content—replace with verified client reviews.</p><div className="testimonial-grid">{reviews.map(r=><article key={r.name}><Quote/><div className="stars">{[1,2,3,4,5].map(n=><Star fill="currentColor" key={n}/>)}</div><p>“{r.text}”</p><strong>{r.name}</strong><span>{r.role}</span></article>)}</div></div></section>
}

function validate(values) {
  const errors={}
  if(!values.name?.trim()) errors.name='Please enter your name.'
  if(!/^[6-9]\d{9}$/.test(values.phone?.replace(/\D/g,''))) errors.phone='Enter a valid 10-digit phone number.'
  if(values.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email='Enter a valid email address.'
  if(!values.message?.trim()) errors.message='Please enter a brief message.'
  return errors
}

function DemoForm({property}) {
  const [values,setValues]=useState({name:'',phone:'',email:'',service:'',message:property?`I would like to schedule a visit for ${property}.`:''})
  const [errors,setErrors]=useState({}); const [sent,setSent]=useState(false)
  function submit(e){e.preventDefault();const next=validate(values);setErrors(next);if(!Object.keys(next).length){const details=[`Name: ${values.name}`,`Phone: ${values.phone}`,values.email&&`Email: ${values.email}`,values.service&&`Service: ${values.service}`,property&&`Property: ${property}`,`Message: ${values.message}`].filter(Boolean).join('\n');window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello KS Construction & Real Estate,\n${details}`)}`,'_blank','noopener,noreferrer');setSent(true)}}
  if(sent) return <div className="form-success"><Check/><h3>Enquiry ready on WhatsApp</h3><p>We opened WhatsApp with your details. Send the message there to reach our team at {PHONE}.</p><button onClick={()=>setSent(false)}>Send another enquiry</button></div>
  return <form onSubmit={submit} noValidate><p className="demo-label"><MessageCircle size={15}/> Your enquiry will open in WhatsApp</p>
    <div className="form-row"><label>Name *<input value={values.name} onChange={e=>setValues({...values,name:e.target.value})}/>{errors.name&&<small>{errors.name}</small>}</label><label>Phone *<input value={values.phone} onChange={e=>setValues({...values,phone:e.target.value})}/>{errors.phone&&<small>{errors.phone}</small>}</label></div>
    <label>Email<input value={values.email} onChange={e=>setValues({...values,email:e.target.value})}/>{errors.email&&<small>{errors.email}</small>}</label>
    {!property&&<label>Interested service<select value={values.service} onChange={e=>setValues({...values,service:e.target.value})}><option value="">Select a service</option>{[...services.map(s=>s.name),'Real Estate'].map(x=><option key={x}>{x}</option>)}</select></label>}
    <label>Message *<textarea rows="4" value={values.message} onChange={e=>setValues({...values,message:e.target.value})}/>{errors.message&&<small>{errors.message}</small>}</label>
    <button className="btn btn-gold" type="submit"><MessageCircle size={18}/> Send on WhatsApp <ArrowRight size={18}/></button>
  </form>
}

function SiteVisitForm({property}) { return <div className="visit-form"><h3>Schedule a site visit</h3><DemoForm property={property}/></div> }

function ContactPage() {
  return <><PageMeta title="Contact" description="Contact KS Construction & Real Estate for construction and property enquiries."/><PageHero title="Let's build what comes next." subtitle="Your next chapter starts here" image={image('photo-1497366754035-f200968a6e72',1800,800)}/>
    <section className="section contact-layout"><div className="contact-intro"><SectionHead eyebrow="Talk to KS" title="A good project begins with a good conversation." text="Tell us where you are in your journey. Our Bengaluru team will help you find a clear next step."/><div className="contact-details"><a href={`tel:+${WHATSAPP}`}><span className="contact-icon"><Phone/></span><span><small>CALL OUR TEAM</small>{PHONE}</span><ArrowRight className="contact-arrow"/></a><a href={`mailto:${EMAIL}`}><span className="contact-icon"><Mail/></span><span><small>EMAIL US</small>{EMAIL}</span><ArrowRight className="contact-arrow"/></a><div><span className="contact-icon"><MapPin/></span><span><small>FIND US</small>MG Road, Bengaluru, Karnataka</span><ArrowRight className="contact-arrow"/></div></div><a className="contact-whatsapp-link" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><MessageCircle/> Usually responds within one business day</a></div><div className="contact-form-card"><div className="contact-form-heading"><span>01 / YOUR ENQUIRY</span><h3>Tell us a little about it.</h3><p>Share a few details and we’ll take it from there.</p></div><DemoForm/></div></section>
    <section className="map" aria-label="Map location"><div><MapPin/><h3>KS Construction & Real Estate</h3><p>MG Road, Bengaluru, Karnataka</p><a href="https://maps.google.com/?q=MG+Road+Bengaluru" target="_blank" rel="noreferrer">Open in Google Maps</a></div></section>
  </>
}

function Empty({title,text}) { return <section className="empty-state page-empty"><h1>{title}</h1><p>{text}</p><Link className="btn btn-dark" to="/">Return Home</Link></section> }

function Footer() {
  return <footer><div className="footer-main"><div><Logo light/><p>Integrated construction and real estate services built on craftsmanship, clarity and lasting value.</p><div className="socials"><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a href={`tel:+${WHATSAPP}`} aria-label="Call KS Construction"><Phone/></a><a href={`mailto:${EMAIL}`} aria-label="Email KS Construction"><Mail/></a></div></div><div><h4>Explore</h4><Link to="/about">About Us</Link><Link to="/properties">Properties</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link></div><div><h4>Services</h4>{services.slice(0,4).map(s=><Link key={s.name} to="/services">{s.name}</Link>)}</div><div><h4>Contact</h4><a href={`tel:+${WHATSAPP}`}>{PHONE}</a><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp our team</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>MG Road, Bengaluru</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} KS Construction & Real Estate</span><span>Privacy · Terms</span></div></footer>
}
function WhatsAppButton() { return <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello KS Construction & Real Estate')}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp KS Construction at ${PHONE}`}><MessageCircle/><span>{PHONE}</span></a> }

function ConciergeChat() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Vanakkam! I’m the KS smart assistant. Ask me about construction, properties, packages, or booking a site visit. தமிழிலும் கேளுங்கள்.', to: '/services', action: 'Explore services' }])
  const suggestions = ['Construction cost', 'Available properties', 'Book a site visit']

  function answer(raw) {
    const question = raw.trim()
    if (!question) return
    const q = question.toLowerCase()
    const tamilQuery = /selavu|vilai|veedu|manai|kattumanam|paarkka|thodarpu|pesunga|enna|eppadi/.test(q)
    let reply
    if (/price|cost|budget|rate|sq.?ft|package|selavu|vilai/.test(q)) reply = { text: tamilQuery ? 'கட்டுமான பேக்கேஜ்கள் சதுர அடிக்கு ₹1,699 முதல் தொடங்குகின்றன. தள விவரங்களையும் தேவைகளையும் பகிர்ந்தால் சரியான scope மற்றும் estimate வழங்குவோம்.' : 'Our sample construction packages start at ₹1,699 per sq.ft. Premium options start at ₹2,499 and Luxury at ₹3,499. We’ll confirm the right scope and final estimate after learning about your site and requirements.', to: '/contact', action: 'Request a quote' }
    else if (/property|villa|apartment|plot|buy|home|house|veedu|manai/.test(q)) reply = { text: tamilQuery ? 'Bengaluru-வில் உள்ள villas, apartments, residential plots, commercial spaces ஆகியவற்றைப் பார்க்கலாம். Location, வகை, budget அடிப்படையில் filter செய்யலாம்.' : 'Browse our Bengaluru collection of villas, apartments, residential plots, and commercial spaces. You can filter by location, property type, and budget.', to: '/properties', action: 'View properties' }
    else if (/visit|viewing|site/.test(q)) reply = { text: 'Choose a property and use “Schedule a site visit”, or send us a WhatsApp message and our Bengaluru team can coordinate a time with you.', to: '/properties', action: 'Choose a property' }
    else if (/project|portfolio|work|completed/.test(q)) reply = { text: 'See selected completed and ongoing residential, commercial, and interior projects in our portfolio.', to: '/projects', action: 'View projects' }
    else if (/service|construct|build|renovat|interior|plan|turnkey|kattumanam/.test(q)) reply = { text: tamilQuery ? 'வீடு மற்றும் commercial construction, house planning, interior design, renovation, turnkey delivery ஆகிய சேவைகள் உள்ளன.' : 'We support residential and commercial construction, house planning, interior design, renovation, and turnkey delivery.', to: '/services', action: 'Explore services' }
    else if (/contact|call|whatsapp|number|phone|speak|team/.test(q)) reply = { text: `Talk to our team on WhatsApp or call ${PHONE}. Tell us your location and what you’re planning, and we’ll guide you to the right next step.`, external: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Vanakkam KS Construction, I would like to discuss my project.')}`, action: 'WhatsApp KS' }
    else reply = { text: tamilQuery ? 'கட்டுமான சேவைகள் மற்றும் விலை, properties, projects, அல்லது Bengaluru site visit பற்றி உதவுகிறேன். என்ன திட்டமிடுகிறீர்கள்?' : 'I can help with construction services and pricing, property listings, projects, or site visits around Bengaluru. What are you planning?', to: '/contact', action: 'Talk to our team' }
    setMessages(current => [...current, { from: 'you', text: question }, { from: 'bot', ...reply }])
    setDraft('')
  }

  return <div className="concierge-widget">
    {open && <section className="concierge-panel" aria-label="KS AI concierge">
      <header className="concierge-header"><span className="concierge-avatar"><MessageCircle size={19}/></span><div><strong>KS AI Concierge</strong><small><i/> Bengaluru · Online now</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"><X size={19}/></button></header>
      <div className="concierge-messages" role="log" aria-live="polite">{messages.map((message, index) => <div className={`chat-message ${message.from}`} key={`${index}-${message.text}`}><p>{message.text}</p>{message.to && <Link to={message.to} onClick={() => setOpen(false)}>{message.action}<ArrowRight size={14}/></Link>}{message.external && <a href={message.external} target="_blank" rel="noreferrer">{message.action}<ArrowRight size={14}/></a>}</div>)}</div>
      {messages.length === 1 && <div className="concierge-suggestions">{suggestions.map(item => <button key={item} type="button" onClick={() => answer(item)}>{item}</button>)}</div>}
      <form className="concierge-input" onSubmit={event => { event.preventDefault(); answer(draft) }}><input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Ask about your project…" aria-label="Ask the KS assistant"/><button type="submit" aria-label="Send message"><ArrowRight size={19}/></button></form>
      <p className="concierge-footnote">Quick guidance from KS project information · Bengaluru, India</p>
    </section>}
    <button className={`concierge-launcher ${open ? 'opened' : ''}`} type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? 'Close KS assistant' : 'Open KS AI assistant'}>{open ? <X/> : <MessageCircle/>}<span>{open ? 'Close' : 'Ask KS'}</span></button>
  </div>
}

function IntroBuilding() {
  return <motion.div className="intro-building-scene" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.35}}>
    <motion.span className="intro-building-label" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.15}}>A LANDMARK RISES · APARTMENT CONSTRUCTION</motion.span>
    <Suspense fallback={<div className="intro-build-loading">Preparing the build sequence…</div>}><IntroBuildScene/></Suspense>
    <motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.55,delay:14.15}}>A new address takes shape. A legacy rises.</motion.p>
  </motion.div>
}

function IntroScreen({stage}) {
  return <motion.div className={`intro-screen ${stage===1?'intro-build-full':'intro-brand-stage'}`} initial={{opacity:1}} exit={{opacity:0,scale:1.025,transition:{duration:.65,ease:[.76,0,.24,1]}}}>
    <div className="intro-ambient intro-ambient-one"/><div className="intro-ambient intro-ambient-two"/>
    <div className="intro-topline"><span>KS CONSTRUCTION & REAL ESTATE</span><span>{stage===0?'01 / INTRODUCTION':'02 / THE BUILD'}</span></div>
    <AnimatePresence mode="wait" initial={false}>
      {stage===0?<motion.div key="brand-intro" className="intro-center" initial="hidden" animate="show" exit={{opacity:0,y:-18,filter:'blur(5px)'}} variants={{hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.16,delayChildren:.18}}}}>
        <motion.div className="intro-monogram" variants={{hidden:{opacity:0,y:22,scale:.9},show:{opacity:1,y:0,scale:1,transition:{duration:.8,ease:[.22,1,.36,1]}}}}>KS</motion.div>
        <motion.div className="intro-rule" variants={{hidden:{scaleX:0},show:{scaleX:1,transition:{duration:.7,ease:'easeOut'}}}}/>
        <motion.p variants={{hidden:{opacity:0,y:12},show:{opacity:1,y:0,transition:{duration:.7}}}}>Building Dreams. Creating Legacies.</motion.p>
        <motion.span variants={{hidden:{opacity:0},show:{opacity:1,transition:{duration:.6}}}}>Luxury Construction · Premium Properties · Timeless Architecture</motion.span>
      </motion.div>:<IntroBuilding key="building-intro"/>}
    </AnimatePresence>
    <div className="intro-progress"><div key={stage} style={{animationDuration:stage===0?'4s':'15s'}}/><span>{stage===0?'INTRODUCING KS':'APARTMENT LANDMARK IN THE MAKING'}</span></div>
  </motion.div>
}

function SiteRoutes() {
  const location=useLocation()
  return <AnimatePresence mode="wait" initial={false}><motion.main className="page-transition" key={location.pathname} initial={{opacity:0,y:12,filter:'blur(4px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-8,filter:'blur(3px)'}} transition={{duration:.34,ease:[.22,1,.36,1]}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/properties" element={<PropertiesPage/>}/><Route path="/properties/:id" element={<PropertyDetails/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="/projects/:id" element={<ProjectDetails/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="*" element={<Empty title="Page not found" text="The page you requested does not exist."/>}/></Routes></motion.main></AnimatePresence>
}

function AppContent() {
  const [showIntro,setShowIntro]=useState(true)
  const [introStage,setIntroStage]=useState(0)
  const finishIntro=()=>setShowIntro(false)
  useEffect(()=>{if(!showIntro)return;if(introStage===0)void import('./IntroBuildScene.jsx').catch(()=>{});const timer=window.setTimeout(()=>{if(introStage===0)setIntroStage(1);else finishIntro()},introStage===0?4000:15000);return()=>window.clearTimeout(timer)},[showIntro,introStage])
  return <>
    <AnimatePresence>{showIntro&&<IntroScreen key="ks-intro" stage={introStage}/>}</AnimatePresence>
    {!showIntro&&<motion.div className="site-reveal" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}}><ScrollToTop/><Navbar/><SiteRoutes/><Footer/><WhatsAppButton/><ConciergeChat/></motion.div>}
  </>
}

export default function App() {
  return <BrowserRouter><AppContent/></BrowserRouter>
}

