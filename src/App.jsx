import { useState, useEffect, useRef, createContext, useContext } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";

// ============================================================
// THEME & LANGUAGE CONTEXT
// ============================================================
const ThemeContext = createContext();
const LangContext = createContext();

const translations = {
  en: {
    nav: { home:"Home", about:"About Us", services:"Services", visas:"Visas", stories:"Success Stories", blog:"Blog", contact:"Contact", faq:"FAQ", book:"Book Appointment" },
    hero: { badge:"Italy's Premier Immigration Consultancy", h1a:"Your Gateway to", h1b:"La Bella Italia", sub:"Expert visa guidance for work, study, and residency. Trusted by 10,000+ clients across 50+ countries.", cta1:"Book Free Consultation", cta2:"Explore Services" },
    stats: { clients:"Happy Clients", visas:"Visas Approved", rate:"Success Rate", years:"Years of Excellence" },
    why: { title:"Why Choose", span:" Consulenza Italia?", sub:"We combine deep legal expertise with genuine care for your Italian dream." },
    services: { title:"Our", span:" Services", sub:"Comprehensive immigration solutions tailored for every path to Italy." },
    process: { title:"The", span:" Process", sub:"Four simple steps to your Italian visa approval." },
    testi: { title:"Success", span:" Stories", sub:"Real journeys, real results." },
    blog: { title:"Latest", span:" Insights", sub:"Stay informed with expert immigration news." },
    cta: { title:"Ready to Begin Your Italian Journey?", sub:"Schedule a free consultation with our senior immigration experts today.", btn:"Book Free Consultation" },
    footer: { tagline:"Italy's most trusted immigration consultancy.", rights:"All rights reserved." },
  },
  it: {
    nav: { home:"Home", about:"Chi Siamo", services:"Servizi", visas:"Visti", stories:"Storie di Successo", blog:"Blog", contact:"Contatti", faq:"FAQ", book:"Prenota Appuntamento" },
    hero: { badge:"La Premier Consulenza Immigrazione d'Italia", h1a:"Il Tuo Accesso alla", h1b:"Bella Italia", sub:"Guida esperta per visti di lavoro, studio e residenza. Fiducia di oltre 10.000 clienti in 50+ paesi.", cta1:"Consulenza Gratuita", cta2:"Esplora Servizi" },
    stats: { clients:"Clienti Felici", visas:"Visti Approvati", rate:"Tasso di Successo", years:"Anni di Eccellenza" },
    why: { title:"Perché Scegliere", span:" Consulenza Italia?", sub:"Combiniamo profonda competenza legale con vera cura per il vostro sogno italiano." },
    services: { title:"I Nostri", span:" Servizi", sub:"Soluzioni complete di immigrazione." },
    process: { title:"Il", span:" Processo", sub:"Quattro semplici passi per l'approvazione del visto." },
    testi: { title:"Storie di", span:" Successo", sub:"Viaggi reali, risultati reali." },
    blog: { title:"Ultimi", span:" Approfondimenti", sub:"Rimani informato con le ultime notizie." },
    cta: { title:"Pronto per Iniziare il Tuo Viaggio Italiano?", sub:"Prenota una consulenza gratuita con i nostri esperti.", btn:"Prenota Consulenza Gratuita" },
    footer: { tagline:"La consulenza immigrazione più affidabile d'Italia.", rights:"Tutti i diritti riservati." },
  }
};

// ============================================================
// ANIMATED COUNTER
// ============================================================
function AnimatedCounter({ target, suffix="" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ============================================================
// SCROLL REVEAL WRAPPER
// ============================================================
function Reveal({ children, delay=0, direction="up" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const variants = {
    hidden: { opacity:0, y: direction==="up"?40:direction==="down"?-40:0, x: direction==="left"?40:direction==="right"?-40:0 },
    visible: { opacity:1, y:0, x:0, transition:{ duration:0.7, delay, ease:[0.25,0.46,0.45,0.94] } }
  };
  return <motion.div ref={ref} initial="hidden" animate={inView?"visible":"hidden"} variants={variants}>{children}</motion.div>;
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar({ page, setPage, dark, setDark, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = [
    { key:"home", label:t.nav.home }, { key:"about", label:t.nav.about },
    { key:"services", label:t.nav.services }, { key:"visas", label:"Visas ▾", sub:[
      { key:"work-visa", label:"Work Visa" }, { key:"study-visa", label:"Study Visa" },
      { key:"tourist-visa", label:"Tourist Visa" }, { key:"residency", label:"PR / Residency" }
    ]},
    { key:"stories", label:t.nav.stories }, { key:"blog", label:t.nav.blog },
    { key:"faq", label:t.nav.faq }, { key:"contact", label:t.nav.contact },
  ];
  const [visasOpen, setVisasOpen] = useState(false);
  return (
    <motion.nav
      animate={{ height: scrolled ? 64 : 80, backgroundColor: dark ? (scrolled?"rgba(20,20,20,0.97)":"rgba(20,20,20,0.85)") : (scrolled?"rgba(255,255,255,0.97)":"rgba(255,255,255,0.85)") }}
      transition={{ duration:0.3 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <motion.button onClick={()=>setPage("home")} whileHover={{scale:1.03}} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white font-bold text-lg shadow-md">CI</div>
          <span className={`font-bold text-lg tracking-tight ${dark?"text-white":"text-gray-900"}`}>Consulenza<span className="text-green-700"> Italia</span></span>
        </motion.button>
        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => l.sub ? (
            <div key={l.key} className="relative" onMouseEnter={()=>setVisasOpen(true)} onMouseLeave={()=>setVisasOpen(false)}>
              <button className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${dark?"text-gray-200 hover:text-white hover:bg-white/10":"text-gray-700 hover:text-green-700 hover:bg-green-50"}`}>{l.label}</button>
              <AnimatePresence>
                {visasOpen && (
                  <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}}
                    className={`absolute top-full left-0 mt-1 w-44 rounded-2xl shadow-xl overflow-hidden border ${dark?"bg-gray-900 border-gray-700":"bg-white border-gray-100"}`}>
                    {l.sub.map(s=>(
                      <button key={s.key} onClick={()=>{setPage(s.key);setVisasOpen(false);}}
                        className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${dark?"text-gray-200 hover:bg-green-900/40 hover:text-white":"text-gray-700 hover:bg-green-50 hover:text-green-700"}`}>{s.label}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button key={l.key} onClick={()=>setPage(l.key)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors relative ${page===l.key?(dark?"text-white":"text-green-700"):(dark?"text-gray-300 hover:text-white":"text-gray-600 hover:text-green-700")}`}>
              {l.label}
              {page===l.key && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-green-700/10" />}
            </button>
          ))}
        </div>
        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button onClick={()=>setLang(lang==="en"?"it":"en")} className={`hidden sm:flex px-2 py-1 text-xs font-bold rounded-lg border transition-colors ${dark?"border-gray-600 text-gray-300 hover:bg-white/10":"border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{lang==="en"?"🇮🇹 IT":"🇬🇧 EN"}</button>
          <button onClick={()=>setDark(!dark)} className={`p-2 rounded-xl transition-colors ${dark?"bg-white/10 text-yellow-300 hover:bg-white/20":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{dark?"☀️":"🌙"}</button>
          <motion.button whileHover={{scale:1.04}} whileTap={{scale:0.97}} onClick={()=>setPage("booking")}
            className="hidden md:flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-green-700 to-green-800 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-green-700/30 transition-shadow">
            📅 {t.nav.book}
          </motion.button>
          <button onClick={()=>setMobileOpen(!mobileOpen)} className={`lg:hidden p-2 rounded-xl ${dark?"text-white":"text-gray-800"}`}>☰</button>
        </div>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}
            className={`lg:hidden overflow-hidden border-t ${dark?"border-gray-700 bg-gray-900":"border-gray-100 bg-white"}`}>
            <div className="px-4 py-3 flex flex-col gap-1">
              {links.map(l=> l.sub ? l.sub.map(s=>(
                <button key={s.key} onClick={()=>{setPage(s.key);setMobileOpen(false);}}
                  className={`text-left px-3 py-2 text-sm rounded-lg ${dark?"text-gray-300 hover:bg-white/10":"text-gray-600 hover:bg-green-50 hover:text-green-700"}`}>↳ {s.label}</button>
              )) : (
                <button key={l.key} onClick={()=>{setPage(l.key);setMobileOpen(false);}}
                  className={`text-left px-3 py-2 text-sm font-medium rounded-lg ${dark?"text-gray-200 hover:bg-white/10":"text-gray-700 hover:bg-green-50 hover:text-green-700"}`}>{l.label}</button>
              ))}
              <button onClick={()=>{setPage("booking");setMobileOpen(false);}} className="mt-2 px-4 py-3 bg-green-700 text-white text-sm font-semibold rounded-xl">📅 Book Appointment</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer({ setPage, dark, lang }) {
  const t = translations[lang];
  return (
    <footer className={`${dark?"bg-gray-950 border-gray-800":"bg-gray-900 border-gray-800"} border-t mt-0`}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white font-bold">CI</div>
              <span className="text-white font-bold text-lg">Consulenza <span className="text-green-400">Italia</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="flex gap-3 mt-5">
              {["📘","🐦","💼","📸"].map((ico,i)=>(
                <motion.div key={i} whileHover={{scale:1.15,y:-2}} className="w-9 h-9 rounded-xl bg-white/10 hover:bg-green-700/40 flex items-center justify-center cursor-pointer transition-colors">{ico}</motion.div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[["home","Home"],["about","About Us"],["services","Services"],["faq","FAQ"],["blog","Blog"],["contact","Contact"]].map(([k,l])=>(
                <button key={k} onClick={()=>setPage(k)} className="text-left text-gray-400 hover:text-green-400 text-sm transition-colors">{l}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Visa Services</h4>
            <div className="flex flex-col gap-2">
              {[["work-visa","Work Visa"],["study-visa","Study Visa"],["tourist-visa","Tourist Visa"],["residency","PR / Residency"]].map(([k,l])=>(
                <button key={k} onClick={()=>setPage(k)} className="text-left text-gray-400 hover:text-green-400 text-sm transition-colors">{l}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <div className="flex items-start gap-2"><span>📍</span><span>Via Roma 45, Milano, Italy 20121</span></div>
              <div className="flex items-center gap-2"><span>📞</span><span>+39 02 1234 5678</span></div>
              <div className="flex items-center gap-2"><span>✉️</span><span>info@consulenzaitalia.com</span></div>
              <div className="flex items-center gap-2"><span>🕐</span><span>Mon–Fri: 9:00 – 18:00 CET</span></div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Consulenza Italia. {t.footer.rights}</p>
          <div className="flex gap-4">
            <button className="hover:text-gray-300 transition-colors">Privacy Policy</button>
            <button className="hover:text-gray-300 transition-colors">Terms of Service</button>
            <button className="hover:text-gray-300 transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
      {/* WhatsApp & Scroll Top */}
      <motion.a href="https://wa.me/390212345678" target="_blank" rel="noreferrer"
        whileHover={{scale:1.1}} whileTap={{scale:0.95}}
        className="fixed bottom-20 right-5 z-50 w-13 h-13 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl transition-colors"
        style={{width:52,height:52}}>💬</motion.a>
      <ScrollTopButton />
    </footer>
  );
}

function ScrollTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}
          onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
          className="fixed bottom-5 right-5 z-50 w-12 h-12 bg-green-700 hover:bg-green-800 text-white rounded-full shadow-2xl flex items-center justify-center text-xl transition-colors">↑</motion.button>
      )}
    </AnimatePresence>
  );
}

// ============================================================
// CTA SECTION (reusable)
// ============================================================
function CTASection({ setPage, dark, lang }) {
  const t = translations[lang];
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className={`relative rounded-3xl overflow-hidden p-10 md:p-16 text-center shadow-2xl ${dark?"bg-gradient-to-br from-green-900 to-green-950":"bg-gradient-to-br from-green-700 to-green-900"}`}>
            <div className="absolute inset-0 opacity-10" style={{backgroundImage:"radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 50%, #fff 1px, transparent 1px)",backgroundSize:"60px 60px"}} />
            <div className="relative z-10">
              <div className="text-4xl mb-4">🇮🇹</div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.cta.title}</h2>
              <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">{t.cta.sub}</p>
              <motion.button whileHover={{scale:1.05,y:-2}} whileTap={{scale:0.97}} onClick={()=>setPage("booking")}
                className="px-8 py-4 bg-white text-green-800 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
                📅 {t.cta.btn}
              </motion.button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
const whyItems = [
  { icon:"⚖️", title:"Legal Expertise", desc:"Our team includes certified immigration lawyers and former embassy staff with deep Italian law knowledge." },
  { icon:"🏆", title:"98% Success Rate", desc:"Industry-leading approval rates across all visa categories, backed by meticulous document preparation." },
  { icon:"🌍", title:"50+ Countries Served", desc:"We've successfully processed applications for clients from over 50 nations worldwide." },
  { icon:"⚡", title:"Fast Processing", desc:"Our streamlined systems and embassy relationships ensure the fastest possible processing times." },
  { icon:"🤝", title:"Dedicated Support", desc:"Each client gets a personal case manager who guides you from start to approval and beyond." },
  { icon:"🔒", title:"Confidential & Secure", desc:"Your documents and personal data are handled with the highest security standards." },
];
const servicesList = [
  { icon:"💼", title:"Work Visa", desc:"Nulla Osta, EU Blue Card, intra-company transfers, and more.", color:"from-blue-500 to-blue-700", key:"work-visa" },
  { icon:"🎓", title:"Study Visa", desc:"University enrollment, language courses, research fellowships.", color:"from-purple-500 to-purple-700", key:"study-visa" },
  { icon:"✈️", title:"Tourist Visa", desc:"Schengen visas, multiple-entry, travel packages.", color:"from-orange-500 to-orange-700", key:"tourist-visa" },
  { icon:"🏡", title:"PR & Residency", desc:"Long-stay permits, permanent residency, citizenship pathways.", color:"from-green-500 to-green-700", key:"residency" },
  { icon:"👨‍👩‍👧", title:"Family Reunion", desc:"Bring your loved ones with family reunification permits.", color:"from-red-500 to-red-700", key:"services" },
  { icon:"🏢", title:"Business Visa", desc:"Investor visas, self-employment permits, business meetings.", color:"from-teal-500 to-teal-700", key:"services" },
];
const processSteps = [
  { step:"01", title:"Free Consultation", desc:"Discuss your goals with our experts and determine the best visa pathway for your situation." },
  { step:"02", title:"Document Preparation", desc:"We compile, verify, and translate all required documents to meet embassy standards." },
  { step:"03", title:"Application Filing", desc:"Our lawyers file your application with precision, minimizing any risk of rejection." },
  { step:"04", title:"Visa Approval", desc:"Receive your visa and get comprehensive guidance on your arrival and settlement in Italy." },
];
const testimonials = [
  { name:"Ahmad Hassan", country:"🇵🇰 Pakistan", visa:"Work Visa", text:"Consulenza Italia made my Italian dream a reality. The team was professional, responsive, and incredibly knowledgeable. My work visa was approved in just 6 weeks!", avatar:"AH", rating:5 },
  { name:"Maria Santos", country:"🇧🇷 Brazil", visa:"Study Visa", text:"From enrollment at Bocconi to my study visa – they handled everything. I couldn't have done it without their expert guidance. Truly exceptional service!", avatar:"MS", rating:5 },
  { name:"David Chen", country:"🇨🇳 China", visa:"PR / Residency", text:"After years of trying alone, Consulenza Italia secured my permanent residency in under a year. Their legal expertise is unmatched. Highly recommend!", avatar:"DC", rating:5 },
  { name:"Fatima Al-Rashid", country:"🇸🇦 Saudi Arabia", visa:"Investor Visa", text:"Professional, thorough, and genuinely caring. They guided our family business setup in Milan perfectly. The whole process was smooth and stress-free.", avatar:"FA", rating:5 },
];
const blogPosts = [
  { title:"Italy's New Digital Nomad Visa: Everything You Need to Know", date:"April 10, 2025", cat:"News", read:"5 min", img:"🏖️" },
  { title:"Top 10 Documents Required for Italian Work Visa 2025", date:"March 28, 2025", cat:"Guide", read:"8 min", img:"📋" },
  { title:"How to Obtain Italian Permanent Residency: A Step-by-Step Guide", date:"March 15, 2025", cat:"Guide", read:"10 min", img:"🏠" },
  { title:"Italy's 'Decreto Flussi': Understanding the Immigration Quotas", date:"February 20, 2025", cat:"Policy", read:"6 min", img:"⚖️" },
];

function HomePage({ setPage, dark, lang }) {
  const t = translations[lang];
  const [testiIdx, setTestiIdx] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setTestiIdx(i=>(i+1)%testimonials.length),4000); return()=>clearInterval(t); },[]);
  return (
    <div>
      {/* HERO */}
      <section className={`relative min-h-screen flex items-center overflow-hidden ${dark?"bg-gradient-to-br from-gray-950 via-green-950 to-gray-950":"bg-gradient-to-br from-green-950 via-green-800 to-gray-900"}`}>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:`url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}} />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 pt-24 pb-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6}}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm mb-6">
                🇮🇹 {t.hero.badge}
              </motion.div>
              <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.1}}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                {t.hero.h1a}<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-200">{t.hero.h1b}</span>
              </motion.h1>
              <motion.p initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.2}}
                className="text-lg text-white/70 mb-8 max-w-xl leading-relaxed">{t.hero.sub}</motion.p>
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.3}}
                className="flex flex-col sm:flex-row gap-4">
                <motion.button whileHover={{scale:1.04,y:-2}} whileTap={{scale:0.97}} onClick={()=>setPage("booking")}
                  className="px-7 py-4 bg-white text-green-800 font-bold text-base rounded-2xl shadow-2xl hover:shadow-white/20 transition-all">
                  📅 {t.hero.cta1}
                </motion.button>
                <motion.button whileHover={{scale:1.04,y:-2}} whileTap={{scale:0.97}} onClick={()=>setPage("services")}
                  className="px-7 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-base rounded-2xl hover:bg-white/20 transition-all">
                  {t.hero.cta2} →
                </motion.button>
              </motion.div>
              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}
                className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-2">
                  {["AH","MS","DC","FA"].map((a,i)=>(
                    <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-700 border-2 border-green-900 flex items-center justify-center text-white text-xs font-bold">{a}</div>
                  ))}
                </div>
                <div className="text-white/80 text-sm"><span className="text-white font-bold">10,000+</span> satisfied clients</div>
                <div className="flex gap-0.5 text-yellow-400 text-sm">★★★★★</div>
              </motion.div>
            </div>
            {/* Hero visual card */}
            <motion.div initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{duration:0.8,delay:0.2}} className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
                  <div className="text-6xl text-center mb-4">🇮🇹</div>
                  <h3 className="text-white text-xl font-bold text-center mb-6">Quick Visa Check</h3>
                  <div className="space-y-4">
                    {[["Nationality","Pakistan 🇵🇰"],["Purpose","Work"],["Duration","2 Years"]].map(([k,v])=>(
                      <div key={k} className="flex justify-between items-center py-3 border-b border-white/10">
                        <span className="text-white/60 text-sm">{k}</span>
                        <span className="text-white font-medium text-sm">{v}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center py-3 border-b border-white/10">
                      <span className="text-white/60 text-sm">Recommended Visa</span>
                      <span className="text-green-300 font-bold text-sm">Work Permit ✓</span>
                    </div>
                  </div>
                  <motion.button whileHover={{scale:1.04}} onClick={()=>setPage("booking")}
                    className="w-full mt-6 py-3 bg-white text-green-800 font-bold rounded-xl text-sm">
                    Get Free Assessment →
                  </motion.button>
                </div>
                {/* Floating badges */}
                <motion.div animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:3}}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-2 text-sm font-bold text-green-800">✅ 98% Success</motion.div>
                <motion.div animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:3.5}}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-2 text-sm font-bold text-green-800">⚡ Fast Track</motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Scroll indicator */}
        <motion.div animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:1.5}} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-2xl">⌄</motion.div>
      </section>

      {/* STATS */}
      <section className={`py-16 ${dark?"bg-gray-900":"bg-white"} border-b ${dark?"border-gray-800":"border-gray-100"}`}>
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{n:10000,s:"+",l:t.stats.clients},{n:15000,s:"+",l:t.stats.visas},{n:98,s:"%",l:t.stats.rate},{n:12,s:"+",l:t.stats.years}].map((st,i)=>(
            <Reveal key={i} delay={i*0.1}>
              <div className="space-y-1">
                <div className="text-4xl font-bold text-green-700"><AnimatedCounter target={st.n} suffix={st.s}/></div>
                <div className={`text-sm font-medium ${dark?"text-gray-400":"text-gray-500"}`}>{st.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>{t.why.title}<span className="text-green-700">{t.why.span}</span></h2>
              <p className={`mt-3 text-lg max-w-2xl mx-auto ${dark?"text-gray-400":"text-gray-600"}`}>{t.why.sub}</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyItems.map((item,i)=>(
              <Reveal key={i} delay={i*0.08}>
                <motion.div whileHover={{y:-6,shadow:"0 20px 40px rgba(0,0,0,0.1)"}}
                  className={`p-7 rounded-3xl border transition-all cursor-default ${dark?"bg-gray-900 border-gray-800 hover:border-green-800":"bg-white border-gray-100 hover:border-green-200 hover:shadow-xl"}`}>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className={`font-bold text-lg mb-2 ${dark?"text-white":"text-gray-900"}`}>{item.title}</h3>
                  <p className={`text-sm leading-relaxed ${dark?"text-gray-400":"text-gray-600"}`}>{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={`py-20 px-4 ${dark?"bg-gray-900":"bg-white"}`}>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>{t.services.title}<span className="text-green-700">{t.services.span}</span></h2>
              <p className={`mt-3 text-lg max-w-2xl mx-auto ${dark?"text-gray-400":"text-gray-600"}`}>{t.services.sub}</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((sv,i)=>(
              <Reveal key={i} delay={i*0.07}>
                <motion.div whileHover={{y:-6}} onClick={()=>setPage(sv.key)} className="cursor-pointer group">
                  <div className={`p-7 rounded-3xl border transition-all h-full ${dark?"bg-gray-950 border-gray-800 hover:border-green-700":"bg-gray-50 border-gray-100 hover:border-green-200 hover:shadow-xl"}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sv.color} flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>{sv.icon}</div>
                    <h3 className={`font-bold text-lg mb-2 ${dark?"text-white":"text-gray-900"}`}>{sv.title}</h3>
                    <p className={`text-sm leading-relaxed mb-4 ${dark?"text-gray-400":"text-gray-600"}`}>{sv.desc}</p>
                    <span className="text-green-600 text-sm font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">Learn More →</span>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-green-50"}`}>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>{t.process.title}<span className="text-green-700">{t.process.span}</span></h2>
              <p className={`mt-3 text-lg max-w-2xl mx-auto ${dark?"text-gray-400":"text-gray-600"}`}>{t.process.sub}</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-green-700/30 via-green-700 to-green-700/30 z-0" />
            {processSteps.map((st,i)=>(
              <Reveal key={i} delay={i*0.12}>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-xl shadow-green-900/30">{st.step}</div>
                  <h3 className={`font-bold text-lg mb-2 ${dark?"text-white":"text-gray-900"}`}>{st.title}</h3>
                  <p className={`text-sm leading-relaxed ${dark?"text-gray-400":"text-gray-600"}`}>{st.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={`py-20 px-4 ${dark?"bg-gray-900":"bg-white"}`}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>{t.testi.title}<span className="text-green-700">{t.testi.span}</span></h2>
              <p className={`mt-3 text-lg ${dark?"text-gray-400":"text-gray-600"}`}>{t.testi.sub}</p>
            </div>
          </Reveal>
          <AnimatePresence mode="wait">
            <motion.div key={testiIdx} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} transition={{duration:0.5}}
              className={`p-10 rounded-3xl border text-center shadow-xl ${dark?"bg-gray-950 border-gray-800":"bg-green-50 border-green-100"}`}>
              <div className="text-4xl text-yellow-400 mb-3">{"★".repeat(testimonials[testiIdx].rating)}</div>
              <blockquote className={`text-lg italic leading-relaxed mb-6 ${dark?"text-gray-300":"text-gray-700"}`}>"{testimonials[testiIdx].text}"</blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white font-bold">{testimonials[testiIdx].avatar}</div>
                <div className="text-left">
                  <div className={`font-bold ${dark?"text-white":"text-gray-900"}`}>{testimonials[testiIdx].name}</div>
                  <div className="text-sm text-gray-500">{testimonials[testiIdx].country} · {testimonials[testiIdx].visa}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_,i)=>(
              <button key={i} onClick={()=>setTestiIdx(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i===testiIdx?"bg-green-700 w-6":"bg-gray-300"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>{t.blog.title}<span className="text-green-700">{t.blog.span}</span></h2>
              <p className={`mt-3 text-lg ${dark?"text-gray-400":"text-gray-600"}`}>{t.blog.sub}</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.map((post,i)=>(
              <Reveal key={i} delay={i*0.08}>
                <motion.div whileHover={{y:-5}} onClick={()=>setPage("blog")} className="cursor-pointer group">
                  <div className={`rounded-3xl overflow-hidden border transition-all ${dark?"bg-gray-900 border-gray-800 hover:border-green-700":"bg-white border-gray-100 hover:shadow-xl"}`}>
                    <div className={`h-36 flex items-center justify-center text-5xl ${dark?"bg-gray-800":"bg-green-50"}`}>{post.img}</div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{post.cat}</span>
                        <span className={`text-xs ${dark?"text-gray-500":"text-gray-400"}`}>· {post.read}</span>
                      </div>
                      <h3 className={`font-bold text-sm leading-snug mb-3 group-hover:text-green-700 transition-colors ${dark?"text-white":"text-gray-900"}`}>{post.title}</h3>
                      <p className={`text-xs ${dark?"text-gray-500":"text-gray-400"}`}>{post.date}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <motion.button whileHover={{scale:1.04}} onClick={()=>setPage("blog")}
              className="px-8 py-3 border-2 border-green-700 text-green-700 font-semibold rounded-2xl hover:bg-green-700 hover:text-white transition-all">
              View All Posts →
            </motion.button>
          </div>
        </div>
      </section>

      <CTASection setPage={setPage} dark={dark} lang={lang} />
    </div>
  );
}

// ============================================================
// ABOUT PAGE
// ============================================================
function AboutPage({ setPage, dark }) {
  const team = [
    { name:"Marco Bianchi", role:"Senior Immigration Lawyer", exp:"15+ years", avatar:"MB" },
    { name:"Sofia Russo", role:"Visa Consultant", exp:"10+ years", avatar:"SR" },
    { name:"Luca Ferrari", role:"Document Specialist", exp:"8+ years", avatar:"LF" },
    { name:"Elena Marino", role:"Client Relations", exp:"6+ years", avatar:"EM" },
  ];
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-green-300">Consulenza Italia</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="text-xl text-white/70 leading-relaxed">
            Italy's most trusted immigration consultancy — transforming dreams into reality for over a decade.
          </motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-white"}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div>
              <div className="text-5xl mb-6">🏛️</div>
              <h2 className={`text-3xl font-bold mb-5 ${dark?"text-white":"text-gray-900"}`}>Our Story</h2>
              <p className={`leading-relaxed mb-4 ${dark?"text-gray-400":"text-gray-600"}`}>Founded in 2012 in Milan, Consulenza Italia began as a small legal office specializing in immigration law. Over the years, we've grown into Italy's premier immigration consultancy, serving clients from over 50 countries with a success rate that speaks for itself.</p>
              <p className={`leading-relaxed mb-6 ${dark?"text-gray-400":"text-gray-600"}`}>Our team of certified lawyers, former embassy officers, and dedicated consultants brings unparalleled expertise to every case. We don't just process applications — we build futures.</p>
              <motion.button whileHover={{scale:1.04}} onClick={()=>setPage("contact")} className="px-6 py-3 bg-green-700 text-white font-semibold rounded-2xl hover:bg-green-800 transition-colors">
                Get In Touch
              </motion.button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {[{n:"2012",l:"Founded"},{n:"10K+",l:"Clients"},{n:"50+",l:"Countries"},{n:"98%",l:"Success Rate"}].map((s,i)=>(
                <div key={i} className={`p-6 rounded-3xl text-center border ${dark?"bg-gray-900 border-gray-800":"bg-green-50 border-green-100"}`}>
                  <div className="text-3xl font-bold text-green-700 mb-1">{s.n}</div>
                  <div className={`text-sm ${dark?"text-gray-400":"text-gray-600"}`}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-900":"bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto">
          <Reveal><div className="text-center mb-14"><h2 className={`text-4xl font-bold ${dark?"text-white":"text-gray-900"}`}>Meet Our <span className="text-green-700">Expert Team</span></h2></div></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m,i)=>(
              <Reveal key={i} delay={i*0.1}>
                <motion.div whileHover={{y:-6}} className={`p-7 rounded-3xl text-center border transition-all ${dark?"bg-gray-950 border-gray-800":"bg-white border-gray-100 hover:shadow-xl"}`}>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-600 to-green-900 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">{m.avatar}</div>
                  <h3 className={`font-bold text-lg ${dark?"text-white":"text-gray-900"}`}>{m.name}</h3>
                  <p className="text-green-600 text-sm mt-1">{m.role}</p>
                  <p className={`text-xs mt-1 ${dark?"text-gray-500":"text-gray-400"}`}>{m.exp} experience</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection setPage={setPage} dark={dark} lang="en" />
    </div>
  );
}

// ============================================================
// SERVICES PAGE
// ============================================================
function ServicesPage({ setPage, dark }) {
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Our <span className="text-green-300">Services</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">Complete Italian immigration solutions under one roof.</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-white"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((sv,i)=>(
              <Reveal key={i} delay={i*0.07}>
                <motion.div whileHover={{y:-6}} onClick={()=>setPage(sv.key)} className="cursor-pointer group">
                  <div className={`p-8 rounded-3xl border transition-all h-full ${dark?"bg-gray-900 border-gray-800 hover:border-green-700":"bg-gray-50 border-gray-100 hover:shadow-xl"}`}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${sv.color} flex items-center justify-center text-3xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>{sv.icon}</div>
                    <h3 className={`font-bold text-xl mb-3 ${dark?"text-white":"text-gray-900"}`}>{sv.title}</h3>
                    <p className={`leading-relaxed mb-4 ${dark?"text-gray-400":"text-gray-600"}`}>{sv.desc}</p>
                    <span className="text-green-600 font-semibold">Learn More →</span>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection setPage={setPage} dark={dark} lang="en" />
    </div>
  );
}

// ============================================================
// VISA PAGE TEMPLATE
// ============================================================
function VisaPage({ type, dark, setPage }) {
  const data = {
    "work-visa": {
      icon:"💼", title:"Italy Work Visa", subtitle:"Build Your Career in the Heart of Europe",
      color:"from-blue-600 to-blue-900",
      about:"The Italian Work Visa (Nulla Osta) allows non-EU nationals to work legally in Italy. Whether you're applying under the Decreto Flussi quota system or through an EU Blue Card for highly skilled workers, we guide you every step.",
      types:["Nulla Osta (General Work Permit)","EU Blue Card (Highly Skilled)","Intra-Company Transfer","Seasonal Work Permit","Self-Employment Visa"],
      docs:["Valid passport (6+ months validity)","Employment contract from Italian employer","Proof of accommodation in Italy","Educational qualifications & translations","Police clearance certificate","Health insurance coverage","Financial proof (sufficient funds)"],
      timeline:"8–12 weeks",
      fee:"€120–€300",
    },
    "study-visa": {
      icon:"🎓", title:"Italy Study Visa", subtitle:"Pursue Excellence at World-Renowned Italian Universities",
      color:"from-purple-600 to-purple-900",
      about:"Italy is home to some of the world's oldest and most prestigious universities. The Italian Student Visa (Visto per Studio) allows you to enroll in degree programs, language courses, and research programs.",
      types:["University Degree Programs","Language Courses (3+ months)","Research Fellowships","Exchange Programs","Vocational Training"],
      docs:["University acceptance letter","Academic transcripts","Language proficiency proof","Proof of financial means (€6,000+/year)","Health insurance","Accommodation proof","Visa application fee receipt"],
      timeline:"6–10 weeks",
      fee:"€50–€120",
    },
    "tourist-visa": {
      icon:"✈️", title:"Italy Tourist Visa", subtitle:"Experience La Dolce Vita with a Hassle-Free Schengen Visa",
      color:"from-orange-500 to-orange-800",
      about:"The Schengen Tourist Visa allows travelers to visit Italy and 26 other European countries for up to 90 days within a 180-day period. Perfect for tourism, family visits, and short cultural stays.",
      types:["Single-Entry Tourist Visa","Double-Entry Visa","Multiple-Entry Visa (1–5 years)","Transit Visa","Medical Treatment Visa"],
      docs:["Confirmed return flight tickets","Hotel bookings / invitation letter","Bank statements (3 months)","Travel insurance (€30,000 minimum)","Employment proof","Photographs (35x45mm, white background)","Completed application form"],
      timeline:"2–4 weeks",
      fee:"€80",
    },
    "residency": {
      icon:"🏡", title:"Italy PR & Residency", subtitle:"Make Italy Your Permanent Home",
      color:"from-green-600 to-green-900",
      about:"Italian Permanent Residency (Permesso di Soggiorno CE per soggiornanti di lungo periodo) grants EU-level rights after 5 years of legal residence. We also guide clients on Italian Citizenship by Descent and naturalization.",
      types:["Long-Stay Residence Permit","Permanent Residency (after 5 years)","EU Long-Term Resident Status","Italian Citizenship by Descent","Naturalization (after 10 years)"],
      docs:["5 years of legal Italian residency","Stable income proof","Italian language certificate (A2+)","Criminal record clearance","Accommodation proof","Tax compliance documents","Previous residence permits"],
      timeline:"3–6 months",
      fee:"€200–€500",
    }
  };
  const d = data[type] || data["work-visa"];
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 bg-gradient-to-br ${d.color}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} className="text-7xl mb-4">{d.icon}</motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">{d.title}</motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-xl text-white/80">{d.subtitle}</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-white"}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <Reveal>
                <div className={`p-7 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-gray-50 border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-4 ${dark?"text-white":"text-gray-900"}`}>About This Visa</h2>
                  <p className={`leading-relaxed ${dark?"text-gray-400":"text-gray-600"}`}>{d.about}</p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className={`p-7 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-gray-50 border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-4 ${dark?"text-white":"text-gray-900"}`}>Visa Types</h2>
                  <ul className="space-y-2">
                    {d.types.map((t,i)=>(
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span className={dark?"text-gray-300":"text-gray-700"}>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className={`p-7 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-gray-50 border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-4 ${dark?"text-white":"text-gray-900"}`}>Required Documents</h2>
                  <ul className="space-y-2">
                    {d.docs.map((doc,i)=>(
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">📄</span>
                        <span className={`text-sm ${dark?"text-gray-300":"text-gray-700"}`}>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <div className="space-y-5">
              <Reveal delay={0.1}>
                <div className={`p-6 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-green-50 border-green-100"}`}>
                  <h3 className={`font-bold text-lg mb-4 ${dark?"text-white":"text-gray-900"}`}>Quick Facts</h3>
                  <div className="space-y-3">
                    {[["⏱️","Processing Time",d.timeline],["💰","Visa Fee",d.fee],["✅","Success Rate","98%"],["🌍","Embassies","50+ countries"]].map(([icon,k,v])=>(
                      <div key={k} className="flex items-center justify-between py-2 border-b border-gray-200/20">
                        <span className={`text-sm flex items-center gap-1 ${dark?"text-gray-400":"text-gray-600"}`}>{icon} {k}</span>
                        <span className={`text-sm font-bold ${dark?"text-white":"text-gray-900"}`}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className={`p-6 rounded-3xl ${dark?"bg-green-900/30 border border-green-800":"bg-green-700"}`}>
                  <h3 className="text-white font-bold text-lg mb-2">Ready to Apply?</h3>
                  <p className="text-white/70 text-sm mb-4">Get a free assessment from our experts today.</p>
                  <motion.button whileHover={{scale:1.04}} onClick={()=>setPage("booking")} className="w-full py-3 bg-white text-green-800 font-bold rounded-xl text-sm">Book Free Consultation</motion.button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <CTASection setPage={setPage} dark={dark} lang="en" />
    </div>
  );
}

// ============================================================
// SUCCESS STORIES PAGE
// ============================================================
const allStories = [
  ...testimonials,
  { name:"James O'Brien", country:"🇮🇪 Ireland", visa:"Work Visa", text:"Moving to Italy for my dream job seemed impossible until Consulenza Italia stepped in. They handled every single document perfectly.", avatar:"JO", rating:5 },
  { name:"Priya Sharma", country:"🇮🇳 India", visa:"Study Visa", text:"Got into University of Bologna thanks to their guidance. The student visa process was seamless!", avatar:"PS", rating:5 },
];

function StoriesPage({ dark }) {
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Success <span className="text-green-300">Stories</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">Real clients, real results, real Italian dreams fulfilled.</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allStories.map((s,i)=>(
              <Reveal key={i} delay={i*0.07}>
                <div className={`p-7 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                  <div className="text-yellow-400 text-lg mb-3">{"★".repeat(s.rating)}</div>
                  <blockquote className={`text-sm leading-relaxed mb-5 italic ${dark?"text-gray-300":"text-gray-700"}`}>"{s.text}"</blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white text-sm font-bold">{s.avatar}</div>
                    <div>
                      <div className={`font-bold text-sm ${dark?"text-white":"text-gray-900"}`}>{s.name}</div>
                      <div className="text-xs text-gray-500">{s.country} · {s.visa}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// BLOG PAGE
// ============================================================
const fullBlogPosts = [
  ...blogPosts,
  { title:"Understanding the EU Blue Card for Italy: A Complete Guide", date:"February 5, 2025", cat:"Guide", read:"7 min", img:"💡" },
  { title:"Italy's Recognition of Foreign Qualifications Explained", date:"January 22, 2025", cat:"Policy", read:"9 min", img:"📜" },
  { title:"5 Common Mistakes That Lead to Italian Visa Rejection", date:"January 10, 2025", cat:"Tips", read:"5 min", img:"⚠️" },
  { title:"How to Apply for Italian Citizenship by Descent", date:"December 18, 2024", cat:"Guide", read:"12 min", img:"🏛️" },
];

function BlogPage({ dark }) {
  const cats = ["All","News","Guide","Policy","Tips"];
  const [active, setActive] = useState("All");
  const filtered = active==="All" ? fullBlogPosts : fullBlogPosts.filter(p=>p.cat===active);
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Blog & <span className="text-green-300">News</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">Expert insights on Italian immigration law and policy.</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 mb-10 flex-wrap">
            {cats.map(c=>(
              <button key={c} onClick={()=>setActive(c)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${active===c?"bg-green-700 text-white shadow-md":"bg-white text-gray-600 border border-gray-200 hover:border-green-300"}`}>{c}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filtered.map((post,i)=>(
                <motion.div key={post.title} initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}} transition={{delay:i*0.05}}>
                  <motion.div whileHover={{y:-5}} className={`rounded-3xl overflow-hidden border transition-all cursor-pointer ${dark?"bg-gray-900 border-gray-800 hover:border-green-700":"bg-white border-gray-100 hover:shadow-xl"}`}>
                    <div className={`h-36 flex items-center justify-center text-5xl ${dark?"bg-gray-800":"bg-green-50"}`}>{post.img}</div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{post.cat}</span>
                        <span className={`text-xs ${dark?"text-gray-500":"text-gray-400"}`}>· {post.read}</span>
                      </div>
                      <h3 className={`font-bold text-sm leading-snug mb-3 ${dark?"text-white":"text-gray-900"}`}>{post.title}</h3>
                      <p className={`text-xs ${dark?"text-gray-500":"text-gray-400"}`}>{post.date}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// FAQ PAGE
// ============================================================
const faqs = [
  { q:"How long does the Italian visa application process take?", a:"Processing times vary by visa type: Tourist visas typically take 2–4 weeks, Work visas 8–12 weeks, Study visas 6–10 weeks, and Residency permits 3–6 months. We recommend applying well in advance of your intended travel date." },
  { q:"What is the success rate for visa applications through your agency?", a:"We maintain a 98% success rate across all visa categories. This is achieved through meticulous document preparation, deep knowledge of embassy requirements, and our established relationships with Italian consular offices worldwide." },
  { q:"Do I need to visit Italy before applying for a visa?", a:"No. Most visa applications are processed through Italian embassies and consulates in your home country. However, certain permits (like Permesso di Soggiorno) are obtained after arriving in Italy." },
  { q:"What happens if my visa application is rejected?", a:"In the rare event of a rejection, we analyze the reason, address all deficiencies, and reapply with a strengthened application at no extra charge. Our near-zero rejection rate is maintained through thorough pre-submission reviews." },
  { q:"Can I bring my family to Italy with me?", a:"Yes. Italy offers family reunification permits that allow spouses, minor children, and in some cases dependent parents to join you. The main applicant must have stable income and adequate accommodation." },
  { q:"How do I qualify for Italian permanent residency?", a:"You must have legally resided in Italy for a minimum of 5 consecutive years, demonstrate a stable income, pass an Italian language test (minimum A2 level), and have no criminal record. We guide you through each requirement." },
  { q:"What is the Decreto Flussi and how does it affect my application?", a:"The Decreto Flussi is Italy's annual immigration quota system that regulates how many non-EU workers can enter Italy. We monitor quota openings (usually December–January) and ensure your application is submitted immediately when quotas open." },
  { q:"Do you offer services in languages other than Italian and English?", a:"Yes, we have consultants fluent in Arabic, Urdu, Hindi, Chinese, French, and Portuguese to serve our diverse international clientele." },
];

function FAQPage({ dark }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Frequently Asked <span className="text-green-300">Questions</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">Everything you need to know about Italian immigration.</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq,i)=>(
            <Reveal key={i} delay={i*0.05}>
              <div className={`rounded-2xl border overflow-hidden transition-all ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                <button onClick={()=>setOpen(open===i?null:i)} className={`w-full text-left px-6 py-5 flex justify-between items-center gap-4 ${dark?"text-white hover:bg-gray-800":"text-gray-900 hover:bg-gray-50"} transition-colors`}>
                  <span className="font-semibold text-sm leading-snug">{faq.q}</span>
                  <motion.span animate={{rotate:open===i?180:0}} transition={{duration:0.3}} className="text-green-600 text-xl flex-shrink-0">⌄</motion.span>
                </button>
                <AnimatePresence>
                  {open===i && (
                    <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.3}}>
                      <div className={`px-6 pb-5 text-sm leading-relaxed ${dark?"text-gray-400 border-t border-gray-800":"text-gray-600 border-t border-gray-100"}`}>
                        <div className="pt-4">{faq.a}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// CONTACT PAGE
// ============================================================
function ContactPage({ dark }) {
  const [form, setForm] = useState({name:"",email:"",phone:"",subject:"",message:""});
  const [sent, setSent] = useState(false);
  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const submit = e => { e.preventDefault(); if(form.name&&form.email&&form.message) setSent(true); };
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-green-500 transition-colors ${dark?"bg-gray-800 border-gray-700 text-white placeholder-gray-500":"bg-white border-gray-200 text-gray-900 placeholder-gray-400"}`;
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Contact <span className="text-green-300">Us</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">We're here to help you every step of the way.</motion.p>
        </div>
      </section>
      <section className={`py-20 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Reveal>
            <div className={`p-8 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
              <h2 className={`text-2xl font-bold mb-6 ${dark?"text-white":"text-gray-900"}`}>Send Us a Message</h2>
              {sent ? (
                <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className={`text-xl font-bold mb-2 ${dark?"text-white":"text-gray-900"}`}>Message Sent!</h3>
                  <p className={dark?"text-gray-400":"text-gray-600"}>We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input name="name" value={form.name} onChange={handle} placeholder="Full Name *" required className={inputCls} />
                    <input name="email" value={form.email} onChange={handle} placeholder="Email Address *" required type="email" className={inputCls} />
                  </div>
                  <input name="phone" value={form.phone} onChange={handle} placeholder="Phone Number" className={inputCls} />
                  <select name="subject" value={form.subject} onChange={handle} className={inputCls}>
                    <option value="">Select Subject</option>
                    <option>Work Visa Inquiry</option>
                    <option>Study Visa Inquiry</option>
                    <option>Tourist Visa Inquiry</option>
                    <option>Residency Application</option>
                    <option>General Inquiry</option>
                  </select>
                  <textarea name="message" value={form.message} onChange={handle} placeholder="Your Message *" required rows={5} className={inputCls+" resize-none"} />
                  <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}} type="submit" className="w-full py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors">
                    Send Message ✉️
                  </motion.button>
                </form>
              )}
            </div>
          </Reveal>
          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className={`p-7 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                <h3 className={`font-bold text-lg mb-4 ${dark?"text-white":"text-gray-900"}`}>Office Information</h3>
                <div className="space-y-4">
                  {[
                    ["📍","Address","Via Roma 45, 20121 Milano, Italy"],
                    ["📞","Phone","+39 02 1234 5678"],
                    ["✉️","Email","info@consulenzaitalia.com"],
                    ["🕐","Hours","Mon–Fri: 9:00–18:00 CET | Sat: 10:00–14:00"],
                  ].map(([icon,label,val])=>(
                    <div key={label} className="flex items-start gap-3">
                      <span className="text-xl">{icon}</span>
                      <div>
                        <div className={`text-xs font-semibold mb-0.5 ${dark?"text-gray-500":"text-gray-400"}`}>{label}</div>
                        <div className={`text-sm ${dark?"text-gray-300":"text-gray-700"}`}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className={`rounded-3xl overflow-hidden border ${dark?"border-gray-800":"border-gray-100"}`}>
                <div className={`h-52 flex items-center justify-center text-center ${dark?"bg-gray-800":"bg-green-50"}`}>
                  <div>
                    <div className="text-5xl mb-2">🗺️</div>
                    <p className={`text-sm ${dark?"text-gray-400":"text-gray-500"}`}>Via Roma 45, Milano<br/>Interactive map would render here</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// BOOKING PAGE
// ============================================================
function BookingPage({ dark }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", phone:"", visa:"", date:"", time:"", notes:"" });
  const handle = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const times = ["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","15:30","16:00","16:30"];
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-green-500 transition-colors ${dark?"bg-gray-800 border-gray-700 text-white placeholder-gray-500":"bg-white border-gray-200 text-gray-900 placeholder-gray-400"}`;
  return (
    <div className="pt-20">
      <section className={`py-20 px-4 ${dark?"bg-gradient-to-br from-gray-950 to-green-950":"bg-gradient-to-br from-green-900 to-green-700"}`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-5xl font-bold text-white mb-4">Book an <span className="text-green-300">Appointment</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="text-lg text-white/70">Schedule a free consultation with our immigration experts.</motion.p>
        </div>
      </section>
      <section className={`py-16 px-4 ${dark?"bg-gray-950":"bg-gray-50"}`}>
        <div className="max-w-2xl mx-auto">
          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {[1,2,3].map(s=>(
              <div key={s} className="flex items-center gap-2">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${s<=step?"bg-green-700 text-white":"bg-gray-200 text-gray-500"}`}>{s<step?"✓":s}</div>
                {s<3 && <div className={`w-12 h-0.5 ${s<step?"bg-green-700":"bg-gray-200"}`} />}
              </div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {step===1 && (
              <motion.div key="s1" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}}>
                <div className={`p-8 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-6 ${dark?"text-white":"text-gray-900"}`}>Personal Details</h2>
                  <div className="space-y-4">
                    <input name="name" value={form.name} onChange={handle} placeholder="Full Name *" className={inputCls} />
                    <input name="email" value={form.email} onChange={handle} placeholder="Email Address *" type="email" className={inputCls} />
                    <input name="phone" value={form.phone} onChange={handle} placeholder="Phone Number" className={inputCls} />
                    <select name="visa" value={form.visa} onChange={handle} className={inputCls}>
                      <option value="">Select Visa Type *</option>
                      <option>Work Visa</option>
                      <option>Study Visa</option>
                      <option>Tourist Visa</option>
                      <option>PR / Residency</option>
                      <option>Family Reunion</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <motion.button whileHover={{scale:1.03}} onClick={()=>form.name&&form.email&&form.visa&&setStep(2)} className="w-full mt-6 py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors">
                    Continue →
                  </motion.button>
                </div>
              </motion.div>
            )}
            {step===2 && (
              <motion.div key="s2" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}}>
                <div className={`p-8 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-6 ${dark?"text-white":"text-gray-900"}`}>Select Date & Time</h2>
                  <div className="space-y-5">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${dark?"text-gray-300":"text-gray-700"}`}>Preferred Date</label>
                      <input name="date" value={form.date} onChange={handle} type="date" min={new Date().toISOString().split("T")[0]} className={inputCls} />
                    </div>
                    <div>
                      <label className={`block text-sm font-medium mb-3 ${dark?"text-gray-300":"text-gray-700"}`}>Available Time Slots</label>
                      <div className="grid grid-cols-4 gap-2">
                        {times.map(t=>(
                          <button key={t} onClick={()=>setForm(f=>({...f,time:t}))}
                            className={`py-2 text-sm rounded-xl border font-medium transition-all ${form.time===t?"bg-green-700 text-white border-green-700":"border-gray-200 hover:border-green-400"} ${dark&&form.time!==t?"border-gray-700 text-gray-300":""}`}>{t}</button>
                        ))}
                      </div>
                    </div>
                    <textarea name="notes" value={form.notes} onChange={handle} placeholder="Any specific questions or notes..." rows={3} className={inputCls+" resize-none"} />
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button onClick={()=>setStep(1)} className={`flex-1 py-4 rounded-xl font-semibold border transition-colors ${dark?"border-gray-700 text-gray-300 hover:bg-gray-800":"border-gray-200 text-gray-700 hover:bg-gray-50"}`}>← Back</button>
                    <motion.button whileHover={{scale:1.03}} onClick={()=>form.date&&form.time&&setStep(3)} className="flex-2 flex-1 py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors">Review →</motion.button>
                  </div>
                </div>
              </motion.div>
            )}
            {step===3 && (
              <motion.div key="s3" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}}>
                <div className={`p-8 rounded-3xl border ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                  <h2 className={`text-2xl font-bold mb-6 ${dark?"text-white":"text-gray-900"}`}>Confirm Appointment</h2>
                  <div className={`p-5 rounded-2xl mb-6 ${dark?"bg-gray-800":"bg-green-50"}`}>
                    {[["👤","Name",form.name],["✉️","Email",form.email],["📱","Phone",form.phone||"–"],["📋","Visa Type",form.visa],["📅","Date",form.date],["🕐","Time",form.time],].map(([icon,k,v])=>(
                      <div key={k} className="flex justify-between py-2 border-b border-gray-200/30 last:border-0">
                        <span className={`text-sm ${dark?"text-gray-400":"text-gray-500"}`}>{icon} {k}</span>
                        <span className={`text-sm font-semibold ${dark?"text-white":"text-gray-900"}`}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <p className={`text-xs mb-6 ${dark?"text-gray-500":"text-gray-400"}`}>By confirming, you agree to our terms. A confirmation email will be sent to {form.email}.</p>
                  <div className="flex gap-3">
                    <button onClick={()=>setStep(2)} className={`flex-1 py-4 rounded-xl font-semibold border transition-colors ${dark?"border-gray-700 text-gray-300":"border-gray-200 text-gray-700"}`}>← Back</button>
                    <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}}
                      onClick={()=>setStep(4)}
                      className="flex-1 py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors">
                      Confirm Booking ✓
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
            {step===4 && (
              <motion.div key="s4" initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}}>
                <div className={`p-10 rounded-3xl border text-center ${dark?"bg-gray-900 border-gray-800":"bg-white border-gray-100"}`}>
                  <motion.div animate={{scale:[1,1.2,1]}} transition={{duration:0.6}} className="text-7xl mb-6">🎉</motion.div>
                  <h2 className={`text-3xl font-bold mb-3 ${dark?"text-white":"text-gray-900"}`}>Appointment Confirmed!</h2>
                  <p className={`text-lg mb-2 ${dark?"text-gray-300":"text-gray-700"}`}>Your consultation is scheduled for</p>
                  <p className="text-green-700 font-bold text-xl mb-6">{form.date} at {form.time}</p>
                  <p className={`text-sm mb-8 ${dark?"text-gray-400":"text-gray-500"}`}>A confirmation email has been sent to <strong>{form.email}</strong>. Our team will also contact you 24 hours before your appointment.</p>
                  <div className={`p-5 rounded-2xl text-left space-y-2 ${dark?"bg-gray-800":"bg-green-50"} mb-6`}>
                    <p className={`text-sm font-semibold ${dark?"text-white":"text-gray-900"}`}>📋 What to Prepare:</p>
                    {["Valid passport","Recent passport photographs","Any previous visa refusals (if applicable)","Employment/enrollment documents"].map(i=>(
                      <p key={i} className={`text-sm flex items-center gap-2 ${dark?"text-gray-400":"text-gray-600"}`}><span className="text-green-600">✓</span>{i}</p>
                    ))}
                  </div>
                  <button onClick={()=>{setStep(1);setForm({name:"",email:"",phone:"",visa:"",date:"",time:"",notes:""}); }} className="px-6 py-3 border-2 border-green-700 text-green-700 font-semibold rounded-xl hover:bg-green-700 hover:text-white transition-all">
                    Book Another Appointment
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// PAGE TRANSITION WRAPPER
// ============================================================
function PageWrapper({ children }) {
  return (
    <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.4,ease:"easeInOut"}}>
      {children}
    </motion.div>
  );
}

// ============================================================
// LOADING SPINNER
// ============================================================
function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-green-900 flex items-center justify-center z-[200]">
      <motion.div initial={{opacity:0,scale:0.5}} animate={{opacity:1,scale:1}} className="text-center">
        <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:"linear"}} className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full mx-auto mb-4" />
        <div className="text-white font-bold text-xl">Consulenza Italia</div>
        <div className="text-white/60 text-sm mt-1">Loading...</div>
      </motion.div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);
  
  useEffect(() => { window.scrollTo({top:0,behavior:"smooth"}); }, [page]);

  const renderPage = () => {
    switch(page) {
      case "home": return <HomePage setPage={setPage} dark={dark} lang={lang} />;
      case "about": return <AboutPage setPage={setPage} dark={dark} />;
      case "services": return <ServicesPage setPage={setPage} dark={dark} />;
      case "work-visa": return <VisaPage type="work-visa" dark={dark} setPage={setPage} />;
      case "study-visa": return <VisaPage type="study-visa" dark={dark} setPage={setPage} />;
      case "tourist-visa": return <VisaPage type="tourist-visa" dark={dark} setPage={setPage} />;
      case "residency": return <VisaPage type="residency" dark={dark} setPage={setPage} />;
      case "stories": return <StoriesPage dark={dark} />;
      case "blog": return <BlogPage dark={dark} />;
      case "faq": return <FAQPage dark={dark} />;
      case "contact": return <ContactPage dark={dark} />;
      case "booking": return <BookingPage dark={dark} />;
      default: return <HomePage setPage={setPage} dark={dark} lang={lang} />;
    }
  };

  return (
    <div className={`min-h-screen ${dark?"bg-gray-950 text-white":"bg-white text-gray-900"} transition-colors duration-300`}>
      <AnimatePresence>{loading && <LoadingSpinner />}</AnimatePresence>
      {!loading && (
        <>
          <Navbar page={page} setPage={setPage} dark={dark} setDark={setDark} lang={lang} setLang={setLang} />
          <AnimatePresence mode="wait">
            <PageWrapper key={page}>
              {renderPage()}
            </PageWrapper>
          </AnimatePresence>
          <Footer setPage={setPage} dark={dark} lang={lang} />
        </>
      )}
    </div>
  );
}