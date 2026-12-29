import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, Calculator, ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { plans } from './plans'
import { startMeasurement } from './medicao'

export const official = 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-conjunto-receita-federal-do-brasil-2013-rfb-e-comite-gestor-do-ibs-2013-cgibs'
export const transition = 'https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda/entenda-a-reforma-tributaria-do-consumo/'
export const money = v => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v)
const Access = createContext(null)
const links = [['Como funciona','/#como-funciona'],['Recursos','/#recursos'],['Planos','/#planos'],['Dúvidas','/#duvidas'],['Blog','/blog/']]

function Logo() {
  return <a className="brand" href="/" aria-label="Tributária no Preço, início"><img src="/logo.webp" width="465" height="154" alt="Tributária no Preço"/></a>
}

export function CTA({position, login=false, label='Iniciar teste', plan}) {
  const {urls,open}=useContext(Access)
  let url = login ? urls.login : urls.signup
  if (plan && url) {
    const target = new URL(url)
    target.searchParams.set('plano',plan)
    url = target.href
  }
  return <a data-create={login?undefined:position} data-login={login?'':undefined}
    href={url || '#aviso'} onClick={e=>{if(!url){e.preventDefault();open(login?'login':plan||'teste')}}}
    className={login?'enter':'cta'}>
    {login?'Entrar':<>{label} <ArrowUpRight size={19} strokeWidth={2.1}/></>}
  </a>
}

function talk(number, topic){
  return 'https://wa.me/'+number+'?text='+encodeURIComponent('Olá! Quero saber mais sobre '+topic+' do Tributária no Preço.')
}

export function ContactCTA(){
  const {urls}=useContext(Access)
  const href=urls.phone?talk(urls.phone,'o plano Contador ou uma proposta personalizada'):urls.contact
  return <a className="cta" data-contact="contador" href={href || '#contato'} target="_blank" rel="noopener noreferrer">
    Fale com a gente <ArrowUpRight size={19}/>
  </a>
}

function Header({path}) {
  const [expanded,setExpanded]=useState(false)
  const ref=useRef(null)
  useEffect(()=>{
    function dismiss(e){
      if (e.key==='Escape'){setExpanded(false);ref.current.focus()}
      if (!e.target.closest?.('header') && !e.key) setExpanded(false)
    }
    if(!expanded)return
    for(const k of ['keydown','focusin','pointerdown']) document.addEventListener(k,dismiss)
    return ()=>{for(const k of ['keydown','focusin','pointerdown']) document.removeEventListener(k,dismiss)}
  },[expanded])
  return <header>
    <a className="skip" href="#principal">Ir para o conteúdo</a>
    <div className="wrap bar flex items-center justify-between">
      <Logo/>
      <button className="toggle" ref={ref} aria-label={expanded?'Fechar menu':'Abrir menu'} aria-expanded={expanded}
        aria-controls="menu" onClick={()=>setExpanded(!expanded)}>{expanded?<X/>:<Menu/>}</button>
      <nav id="menu" aria-label="Principal" className={expanded?'expanded':''} onClick={()=>setExpanded(false)}>
        {links.map(([name,url])=><a key={url} href={url} aria-current={path.startsWith(url)?'page':undefined}>{name}</a>)}
        <CTA login/>
      </nav>
      <CTA position="menu"/>
    </div>
  </header>
}

export function Shell({children,path}) {
  const [urls,setUrls]=useState({})
  const [intent,setIntent]=useState('teste')
  const selected=plans.find(plan=>plan.id===intent && plan.cents!==null)
  const isLogin=intent==='login'
  const modal=useRef(null)
  useEffect(()=>{
    const {sistema,email,whatsapp}=window.CONFIG||{}
    let params=[...new URLSearchParams(location.search)].filter(([name])=>/^utm_/i.test(name))
    try{
      if(params.length) sessionStorage.setItem('utm',JSON.stringify(params))
      else params=JSON.parse(sessionStorage.getItem('utm')||'[]')
    }catch{}
    const contact=email?'mailto:'+email:whatsapp?'https://wa.me/'+whatsapp.replace(/\D/g,''):null
    const base=sistema?.trim().replace(/\/+$/,'')
    const query=new URLSearchParams(params).toString()
    setUrls({contact,phone:whatsapp?.replace(/\D/g,''),label:email||whatsapp,login:base && base+'/entrar',signup:base && base+'/criar-conta'+(query?'?'+query:'')})
    startMeasurement()
    const jump=()=>{
      const target=document.getElementById(location.hash.slice(1))
      if(target?.tagName==='DETAILS')target.open=true
    }
    jump()
    window.addEventListener('hashchange',jump)
    return ()=>window.removeEventListener('hashchange',jump)
  },[])
  return <Access.Provider value={{urls,open:(action)=>{setIntent(action);modal.current.showModal()}}}>
    <Header path={path}/>
    <main id="principal">{children}</main>
    <footer id="contato"><div className="wrap">
      <div className="flex flex-wrap justify-between items-center gap-8">
        <Logo/><div className="flex flex-wrap items-center gap-x-7 gap-y-1">
          <a href="/blog/">Blog</a><a href="/termos/">Termos de uso</a><a href="/privacidade/">Privacidade</a>
          <button data-cookies="">Cookies</button>{urls.contact&&<a href={urls.contact}>{urls.label}</a>}
        </div>
      </div>
      <div className="legal flex justify-between flex-wrap gap-3">
        <span>Richard Santos Sistemas e Tecnologia LTDA · CNPJ 64.982.166/0001-33</span>
        <span>As simulações são estimativas. Confirme com seu contador.</span>
      </div>
    </div></footer>
    <dialog ref={modal} id="aviso" aria-labelledby="aviso-titulo">
      <form method="dialog">
        <h2 id="aviso-titulo">{isLogin?'Acesso indisponível':selected?'Plano '+selected.name:'Teste com XML'}</h2>
        {isLogin?<p>O acesso ao sistema ainda não está ativo nesta página.</p>
          :selected?<p>A contratação online ainda não está ativa nesta página. Fale com a equipe para conhecer o plano {selected.name} de {money(selected.cents/100)} por mês.</p>
          :<p>O envio da sua nota ainda não está disponível nesta página. Veja a demonstração com uma nota de exemplo.</p>}
        <div className="flex gap-5 flex-wrap"><button>Fechar</button>
          {selected && urls.phone
            ? <a className="cta" target="_blank" rel="noopener noreferrer" href={talk(urls.phone,'o plano '+selected.name)}>Falar no WhatsApp <ArrowUpRight size={18}/></a>
            : <a className="cta" href={isLogin?'/#calculadora':'/#notas-e-creditos'} onClick={()=>modal.current.close()}>{isLogin?'Abrir calculadora':'Ver demonstração'} <ArrowRight size={18}/></a>}
        </div>
      </form>
    </dialog>
    <aside id="cookies" hidden aria-labelledby="cookie-title">
      <h2 id="cookie-title">Preferências de cookies</h2>
      <p>Guardamos sua escolha neste navegador. <span id="optional"/> <a href="/privacidade/">Ver privacidade</a></p>
      <div className="flex justify-end gap-6"><button id="reject">Recusar</button><button className="cta" id="accept">Aceitar</button><button id="dismiss">Fechar</button></div>
    </aside>
  </Access.Provider>
}

const examples=[
  {name:'Tênis casual',now:[72,18,30],next:[75,21,30]},
  {name:'Camiseta básica',now:[30,8,12],next:[31,9,12]},
  {name:'Mochila urbana',now:[95,25,40],next:[98,30,40]}
]

function Price({future=false,values}) {
  const total=values.reduce((sum,n)=>sum+n,0)
  return <div className={'price '+(future?'future':'')}>
    <div className="flex justify-between items-center"><span className="period">{future?'2027':'Hoje'}</span>
      <svg width="63" height="24" viewBox="0 0 63 24" aria-hidden="true">
        <path d={future?'M1 21 10 17 17 18 30 9 38 14 47 8 52 10 62 2':'M1 19 12 13 21 15 30 10 38 12 45 6 54 10 62 6'} stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinejoin="round"/>
      </svg>
    </div>
    <strong><span className="sr-only">Preço de venda </span>{money(total)}</strong>
    <dl>{['Custo','Impostos','Lucro'].map((l,i)=><div key={l}><dt>{l}</dt><dd>{money(values[i])}</dd></div>)}</dl>
  </div>
}

function Showcase(){
  const [index,setIndex]=useState(0)
  const current=examples[index]
  return <div className="showcase" role="group" aria-label="Exemplos de preço por unidade">
    <img className="sculpture" fetchPriority="high" alt="" width="1120" height="1120"
      src="/percentual.webp"
      srcSet="/percentual-440.webp 440w, /percentual-640.webp 640w, /percentual-896.webp 896w, /percentual.webp 1120w"
      sizes="(max-width: 590px) 98vw, (max-width: 940px) min(84vw, 531px), (max-width: 1190px) 50vw, min(42vw, 584px)"/>
    <div className="deck" aria-live="polite" aria-atomic="true">
      <span className="sr-only">{current.name}</span>
      <Price values={current.now}/><span className="transfer"><ArrowRight size={20}/></span>
      <Price values={current.next} future/>
    </div>
    <div className="switcher">
      <button aria-label="Exemplo anterior" onClick={()=>setIndex((index+examples.length-1)%examples.length)}><ChevronLeft size={17}/></button>
      <span>Exemplo <i/> <b>{current.name}</b></span>
      <button aria-label="Próximo exemplo" onClick={()=>setIndex((index+1)%examples.length)}><ChevronRight size={17}/></button>
    </div>
  </div>
}

export function Hero(){
  return <>
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="pitch">
          <a href="#linha-do-tempo" className="event"><i/> Reforma tributária <span/> 2026 – 2033 <ArrowRight size={14}/></a>
          <h1>Seu preço de <br/>2027 não pode <br/>ser <em>um chute.</em></h1>
          <p>Veja quanto custa cada compra e quanto cobrar em cada venda com a chegada da <a title="Contribuição sobre Bens e Serviços" href="#cbs-ibs">CBS</a> e do <a href="#cbs-ibs" title="Imposto sobre Bens e Serviços">IBS</a>.</p>
          <div className="hero-actions"><CTA position="abertura" label="Testar com meu XML"/><a className="second" href="#calculadora"><Calculator size={19}/>Calcular um preço agora</a></div>
          <a className="demo-link" href="#notas-e-creditos">Ver exemplo de importação XML e créditos <ArrowRight size={15}/></a>
        </div>
        <Showcase/>
      </div>
    </section>
    <aside className="news"><div className="wrap">
      <CalendarDays size={21}/><p>A cobrança da CBS está prevista para <strong>1º de março de 2027.</strong></p>
      <a target="_blank" rel="noopener" href={official}>Fonte oficial <ArrowUpRight size={16}/></a>
    </div></aside>
  </>
}

