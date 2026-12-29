import { Plans } from './Plans.jsx'
import { InvoiceDemo } from './InvoiceDemo'
import {useState} from 'react'
import {ArrowRight,ArrowUpRight,ChartNoAxesCombined,FileSpreadsheet,Files,Store,Plus,ArrowLeftRight,Calculator,ShieldCheck,Building2,ReceiptText,ChartPie,TrendingDown,ChevronRight,Users,PackageOpen} from 'lucide-react'
import {Shell, CTA, Hero, official, transition} from './UI'
import {CalculatorSection} from './Calculator'
import pages from './pages.json'

function Problem(){
  return <section className="wrap section">
    <div className="intro-title"><span className="eyeline">O que muda na prática</span>
      <h2>Seu preço ficou igual.<br/>E o seu <em>lucro?</em></h2>
    </div>
    <div className="issues grid md:grid-cols-3">
      {[
        [Store,'O fornecedor reajustou','A próxima compra ficou mais cara. Quanto desse aumento cabe na margem antes de você precisar mudar a etiqueta?'],
        [ReceiptText,'O crédito mudou','Duas notas de mesmo valor podem ter custos diferentes. Confira os créditos que a sua empresa pode aproveitar.'],
        [TrendingDown,'A margem encolheu','O preço na prateleira continua igual, mas sobra menos em cada venda. Compare o lucro em reais antes de repor o estoque.']
      ].map(([Icon,title,text])=><article key={title}><Icon size={32} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p></article>)}
    </div>
  </section>
}

const steps=[
  ['Informe sua empresa','Indique seu regime tributário e sua atividade para comparar os custos de acordo com a sua operação.',Building2,['Atividade','Comércio','Regime tributário','Simples Nacional']],
  ['Cadastre um item','Importe uma nota de compra em XML e teste com até 5 produtos, sem cartão e sem prazo. O Básico permite importar até 10 notas por mês.',PackageOpen,['Produto','Tênis casual','Custo por unidade','R$ 72,00']],
  ['Compare os resultados','Compare impostos, margem e lucro hoje e em 2027. Na revisão da nota, você escolhe o preço que vai para o cadastro de cada produto.',ChartNoAxesCombined,['Hoje','R$ 120,00','Em 2027','R$ 126,00']]
]

function Steps(){
  const [active,setActive]=useState(0)
  const [label,,Icon,data]=steps[active]
  return <section id="como-funciona" className="mist"><div className="wrap section grid lg:grid-cols-2 items-center gap-10 lg:gap-20">
    <div><span className="eyeline">Como funciona</span><h2>Da nota de compra <br/>ao <em>preço de venda.</em></h2>
      <div className="step-list">{steps.map(([title,text],i)=><div key={title} className={active===i?'active':''}>
        <button aria-pressed={active===i} onClick={()=>setActive(i)}><span>0{i+1}</span>{title}<ChevronRight size={18}/></button>
        <p hidden={i!==active}>{text}</p>
      </div>)}</div>
    </div>
    <div className="sample" aria-live="polite">
      <div className="sheet" key={active}>
        <div className="flex justify-between items-center"><Icon size={28}/><span>Exemplo</span></div>
        <h3>{label}</h3>
        <dl>{[0,2].map(i=><div key={i}><dt>{data[i]}</dt><dd>{data[i+1]}</dd></div>)}</dl>
        <div className="flex gap-2 mt-7">{steps.map((_,i)=><div className={i<=active?'done':''} key={i}/>)}</div>
      </div>
    </div>
  </div></section>
}

const advanced='Profissional e Contador'
const basic='A partir do Básico'
const tools=[
  [Files,'Importe notas de compra','Use o XML da nota para conferir o custo de cada item. No Profissional e no Contador, você também pode enviar arquivos ZIP e PDF.',basic],
  [FileSpreadsheet,'Atualize até 10 mil linhas','Importe produtos em planilhas do Excel ou em arquivos de texto com colunas (CSV). Confira os itens antes de atualizar o catálogo.',advanced],
  [ArrowLeftRight,'Compare fornecedores','Veja as ofertas para o mesmo produto e compare o custo depois dos créditos. Salve as simulações para rever a conta depois.',basic],
  [ChartNoAxesCombined,'Simule a reforma até 2033','Compare de dois a quatro cenários do mesmo tipo. Veja como as mudanças afetam o preço, os tributos e o lucro por unidade.',advanced],
  [ChartPie,'Encontre margens apertadas','Baixe os relatórios de custo, margem e lucro em PDF, Excel ou CSV. Nos planos Profissional e Contador, veja também quais produtos precisam de reajuste.',basic],
  [Calculator,'Calcule preços e consulte regras','Cadastre produtos ou serviços. Use a calculadora, consulte a biblioteca e acompanhe as próximas mudanças no calendário da reforma.','Todos os planos']
]
function Features(){
  return <section id="recursos" className="wrap section">
    <InvoiceDemo/>
    <div className="section-title"><div><span className="eyeline">Mais recursos</span><h2>O que mudou no custo <br/>de <em>cada produto?</em></h2></div>
      <p>Compare compras, teste preços e leve os relatórios para a próxima conversa com seu contador.</p></div>
    <div className="tools grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tools.map(([Icon,title,text,plan])=><article key={title}>
        <Icon size={31} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p>
        <a href="#planos">{plan}<ArrowUpRight size={17}/></a>
      </article>)}
    </div>
  </section>
}

const regimes=[
  ['MEI e Simples Nacional','Separe a compra das despesas','Se você é microempreendedor individual (MEI), distribua suas despesas mensais entre os itens vendidos. No Simples Nacional, confirme sua faixa de faturamento e os impostos de cada atividade com o contador.'],
  ['Lucro Presumido','Separe as receitas por atividade','Compare mercadorias e serviços em contas diferentes. Antes de ajustar o preço, confira a tributação de cada operação e se o cliente poderá aproveitar créditos.'],
  ['Lucro Real','Confira os créditos da compra','Compare o total da nota ao custo depois dos créditos permitidos. Revise frete, devoluções e despesas para avaliar a margem de cada produto.']
]
function Regimes(){
  const [active,setActive]=useState(0)
  function navigate(e,i){
    const next={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key]
    if(next===undefined)return
    e.preventDefault()
    setActive(next)
    document.getElementById('tab'+next).focus()
  }
  return <section className="navy"><div className="wrap section regimes grid lg:grid-cols-2 gap-9 items-center">
    <div><span className="eyeline">Seu regime tributário</span><h2>O que conferir antes de <em>definir o preço?</em></h2></div>
    <div><div role="tablist" aria-label="Regime tributário" className="flex flex-wrap gap-2">
      {regimes.map(([tab],i)=><button key={tab} role="tab" id={'tab'+i} aria-controls={'panel'+i} onKeyDown={e=>navigate(e,i)} onClick={()=>setActive(i)}
        tabIndex={active===i?0:-1} aria-selected={active===i}>{tab}</button>)}
    </div>
    {regimes.map(([tab,title,text],i)=><div key={tab} role="tabpanel" tabIndex={0} id={'panel'+i} aria-labelledby={'tab'+i} hidden={active!==i}><h3>{title}</h3><p>{text}</p></div>)}</div>
  </div></section>
}

function Calendar(){
  return <section id="linha-do-tempo" className="wrap section">
    <span className="eyeline">Linha do tempo</span>
    <h2>A reforma tributária <em>até 2033.</em></h2>
    <div className="years grid sm:grid-cols-2 lg:grid-cols-4">
      {[
        ['2026','Ano de testes','As empresas testam os novos tributos e ajustam a emissão das notas.'],
        ['2027','A CBS substitui PIS e Cofins','A contribuição federal substitui as contribuições para o Programa de Integração Social e para o Financiamento da Seguridade Social.'],
        ['2029 a 2032','Entrada gradual do IBS','O IBS entra no lugar do imposto sobre circulação de mercadorias e serviços (ICMS) e do imposto sobre serviços (ISS).'],
        ['2033','Transição completa','O novo sistema passa a funcionar por inteiro, com o IBS no lugar de ICMS e ISS.']
      ].map(([year,title,text])=><div key={year}><b>{year}</b><h3>{title}</h3><p>{text}</p></div>)}
    </div>
    <p className="sources">A previsão de março de 2027 segue o <a href={official}>comunicado da Receita Federal</a>. O acordo foi submetido ao Plenário do Supremo Tribunal Federal (STF). <a href={transition}>Confira as etapas da reforma.</a></p>
  </section>
}

function Offices(){
  return <section className="offices wrap grid lg:grid-cols-2 gap-5">
    <article><Users/><h2>Uma proposta para <em>seu escritório.</em></h2>
      <p>No plano Contador, veja a carteira inteira e confira os custos de cada cliente. Fale com a equipe para definir quantas empresas, pessoas e notas você precisa acompanhar.</p>
      <a href="#planos">Ver plano Contador <ArrowRight size={18}/></a>
    </article>
    <article><ShieldCheck/><h2>Uma fonte para <em>cada regra.</em></h2>
      <p>Cada regra tributária do sistema guarda a norma, o link e a data da conferência. Os cálculos são estimativas. Confirme suas decisões com o contador.</p>
      <a href="/blog/consultar-cbs-ibs/">Onde consultar CBS e IBS <ArrowUpRight size={18}/></a>
    </article>
  </section>
}

const questions = [
  ['Preciso aumentar meus preços?','Depende do custo de compra, dos impostos e da sua margem. Compare o resultado por item antes de mexer na tabela inteira.'],
  ['O que são CBS e IBS?',<>A CBS é a Contribuição sobre Bens e Serviços, um tributo federal. O IBS é o Imposto sobre Bens e Serviços, compartilhado entre estados, municípios e Distrito Federal. <a href="/blog/consultar-cbs-ibs/">Saiba onde consultar as regras.</a></>],
  ['Serve para o Simples Nacional?','Sim. Informe o regime da empresa e confirme com o contador como tratar os créditos e os impostos de cada venda.'],
  ['O sistema substitui o contador?','Não. O sistema mostra estimativas para comparar preços, e o contador confirma as regras aplicáveis ao seu negócio.'],
  ['Como funciona o teste com XML?','O teste é sem cartão e sem prazo. Uma pessoa pode cadastrar 1 empresa, importar 1 nota de compra em XML e testar até 5 produtos. Você só paga se confirmar uma assinatura.'],
  ['Qual a diferença entre o Básico e o Profissional?','Por R$ 49,90 por mês, o Básico inclui 500 produtos, 1 empresa, 1 pessoa e 10 notas em XML por mês. Por R$ 99,90 por mês, o Profissional inclui 1.000 produtos, 5 empresas, 2 pessoas e 1.000 notas por mês. Também aceita ZIP, PDF e planilhas e inclui a gestão de créditos de CBS e IBS.'],
  ['Quais planos incluem o simulador da reforma?','O simulador até 2033 e a comparação de cenários fazem parte dos planos Profissional e Contador. A calculadora de preço desta página continua disponível sem cadastro.'],
  ['Posso consultar se o fornecedor pagou o imposto?','Você pode verificar se o crédito da compra foi liberado, está pendente ou já foi utilizado. Uma pendência não prova falta de pagamento, e a consulta não emite comprovante de quitação do fornecedor.'],
  ['A consulta de CBS e IBS é automática?',<>Com a conexão habilitada e autorizada pela empresa, o sistema consulta a CBS na Receita Federal. Para o IBS, informe o saldo do portal do Comitê Gestor. <a href="/blog/creditos-cbs-por-nota/">Veja a conferência por nota.</a></>],
  ['Qual plano permite importar XML?','Todos os planos aceitam notas de compra em XML. O Básico permite até 10 notas por mês e o Profissional, até 1.000. No Contador, você combina o volume com a equipe.'],
  ['Lê nota de serviço?','Ainda não há leitura automática de nota de serviço. Nos planos com gestão de créditos, você pode cadastrar manualmente os créditos de serviços e fretes, quando aplicáveis.'],
  ['O que é um SaaS para reforma tributária?','SaaS significa software como serviço. Você acessa o sistema pela internet para acompanhar o efeito dos novos tributos no custo das compras e no preço de venda.'],
  ['Posso usar o plano em várias empresas?',<>A assinatura vale para as empresas em que você é proprietário. O Básico inclui 1 empresa e 1 pessoa. O Profissional inclui 5 empresas e 2 pessoas. Para combinar outros limites, <a href="#plano-contador">consulte o plano Contador</a>.</>],
  ['Como cancelo?','Abra a tela Assinatura e solicite o cancelamento. O acesso continua até o fim do período pago.']
]
function FAQ(){
  return <section className="mist" id="duvidas"><div className="wrap section faq grid lg:grid-cols-[.8fr_1.2fr] gap-10">
    <div><span className="eyeline">Dúvidas</span><h2>Perguntas <br/><em>frequentes.</em></h2>
      <a className="more" href="/blog/">Visitar o blog <ArrowUpRight size={18}/></a></div>
    <div>{questions.map(([q,a],i)=><details key={q} id={i===1?'cbs-ibs':undefined}>
      <summary>{q}<Plus size={21}/></summary><p>{a}</p>
    </details>)}</div>
  </div></section>
}
function Home(){
  return <>
    <Hero/><Problem/><CalculatorSection/><Steps/><Features/><Regimes/><Calendar/><Offices/><Plans/><FAQ/>
    <section className="end"><div className="wrap">
      <h2>Veja quanto cobrar hoje e em 2027 a partir da sua <em>nota de compra.</em></h2>
      <CTA position="final" label="Testar com meu XML"/>
    </div></section>
  </>
}

function Blog(){
  return <section className="wrap section blog">
    <span className="eyeline">Blog</span>
    <h1>Reforma tributária e <em>preço de venda.</em></h1>
    <div className="grid md:grid-cols-2 gap-6 mt-12">
      {Object.entries(pages).filter(([,page])=>page.type==='BlogPosting').map(([path,{title,description}],i)=>
        <a href={path} key={path}>
          <div className="cover">{i===0?<Calculator/>:<ReceiptText/>}</div>
          <h2>{title}</h2><p>{description}</p><span className="more">Ler guia <ArrowUpRight size={18}/></span>
        </a>)}
    </div>
  </section>
}

function Article({path}){
  const article=pages[path]
  if(!article)return <section className="wrap section"><h1>Página não encontrada</h1><a className="more" href="/">Voltar ao início</a></section>
  const post=article.type==='BlogPosting'
  return <article className="wrap section article">
    <a className="eyeline" href={post?'/blog/':'/'}>{post?'Blog':'Tributária no Preço'}</a>
    <h1>{article.title.split(' | ')[0]}</h1>
    <div dangerouslySetInnerHTML={{__html:article.article}}/>
    {post&&<a className="cta" href="/#calculadora">Calcular meu preço <ArrowRight size={18}/></a>}
  </article>
}

export function App({path}){
  return <>

    <Shell path={path}>{path==='/'?<Home/>:path==='/blog/'?<Blog/>:<Article path={path}/>}</Shell>
  </>
}
