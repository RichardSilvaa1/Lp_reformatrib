import { useState } from 'react'
import { ArrowUpRight, FileCheck2, Files, Landmark, ListChecks, ScanLine } from 'lucide-react'
import { money } from './UI'
import './invoice-demo.css'

const stages = [
  {
    label: 'Nota de compra', icon: Files,
    title: 'Quanto cobrar por cada item da nota?',
    text: 'Importe o XML da nota fiscal eletrônica (NF-e) de produtos. Revise os itens, escolha a margem ou o multiplicador sobre o custo e confira as sugestões de preço. Ao confirmar, você atualiza o cadastro dos produtos.',
  },
  {
    label: 'Créditos', icon: ScanLine,
    title: 'Quanto do crédito já foi liberado?',
    text: 'Acompanhe os créditos da Contribuição sobre Bens e Serviços (CBS) e do Imposto sobre Bens e Serviços (IBS) por nota e fornecedor. Veja quanto está pendente, liberado ou já utilizado.',
  },
  {
    label: 'Conferência', icon: ListChecks,
    title: 'O saldo do mês bate com o do Fisco?',
    text: 'Envie os XMLs das notas emitidas ou digite os totais. O sistema desconta os créditos liberados e compara o saldo esperado com o da apuração. Se houver diferença, veja o que revisar com o contador.',
  }
]

function Purchase(){
  return <>
    <div className="sample-file">
      <FileCheck2 size={23}/>
      <div><b>NF-e 1042</b><small>Tênis casual · 20 unidades</small></div>
      <span>XML</span>
    </div>
    <dl className="sample-rows">
      <div><dt>Custo por unidade</dt><dd>{money(72)}</dd></div>
      <div><dt>Preço sugerido hoje</dt><dd>{money(120)}</dd></div>
      <div><dt>Preço sugerido em 2027</dt><dd>{money(126)}</dd></div>
    </dl>
  </>
}
const credits = [
  {invoice:'1042',total:120,released:120},
  {invoice:'1058',total:80,released:60}
]
const released = credits.reduce((sum,c)=>sum+c.released,0)
const total = credits.reduce((sum,c)=>sum+c.total,0)

function Credits(){
  return <>
    <div className="balance"><p>Crédito de CBS liberado</p>
      <strong>{money(released)}</strong> <span>de {money(total)}</span>
      <div className="meter"><i style={{width:released/total*100+'%'}}/></div>
      <div className="meter-labels"><span>Liberado</span><span>{money(total-released)} pendentes</span></div>
    </div>
    <ul>{credits.map(c=><li className="credit-line" key={c.invoice}>
      <b>NF-e {c.invoice}</b>
      <span className={c.total===c.released?'paid':'partial'}>{c.total===c.released?'Liberado':'Liberado em parte'}</span>
      <strong>{money(c.released)}</strong>
    </li>)}</ul>
  </>
}

function Conference(){
  const debits=500
  const expected=debits-released
  const presented=300
  return <>
    <dl className="sample-rows">
      <div><dt>CBS das notas emitidas</dt><dd>{money(debits)}</dd></div>
      <div><dt>Créditos liberados</dt><dd>− {money(released)}</dd></div>
      <div><dt>Saldo esperado</dt><dd>{money(expected)}</dd></div>
      <div><dt>Saldo da Receita</dt><dd>{money(presented)}</dd></div>
    </dl>
    <div className="review-alert"><b>Diferença de {money(Math.abs(presented-expected))}</b><br/>Confira o crédito pendente da NF-e 1058.</div>
  </>
}

export function InvoiceDemo(){
  const [active, setActive] = useState(1)
  const stage=stages[active]
  return <div id="notas-e-creditos" className="fiscal-demo">
    <div className="demo-copy">
      <span className="eyeline">{active===0?'Todos os planos':'Profissional e Contador'}</span>
      <h2>Da nota fiscal à <em>conferência do mês.</em></h2>
      <div className="demo-options" role="group" aria-label="Etapas do exemplo">
        {stages.map(({label,icon:Icon},i)=><button key={label} aria-pressed={active===i} aria-controls="demo-screen" onClick={()=>setActive(i)}>
          <Icon size={17}/>{label}
        </button>)}
      </div>
      <div className="demo-info" aria-live="polite"><h3>{stage.title}</h3><p>{stage.text}</p></div>
      <a className="more" href="/blog/creditos-cbs-por-nota/">Como conferir um crédito de CBS <ArrowUpRight size={17}/></a>
    </div>
    <div className="demo-frame">
      <div className="mini-screen" id="demo-screen">
        <div className="mini-bar"><img src="/icone.webp" width="24" height="24" loading="lazy" decoding="async" alt=""/>Tributária no Preço <span>Exemplo</span></div>
        <div className="mini-inner" key={active}>
          <div className="mini-title"><b>{['Itens e preços','Créditos tributários','Conferência de CBS'][active]}</b>
            <span>{active===0?'Por unidade':'Abril de 2027'}</span></div>
          {[<Purchase/>,<Credits/>,<Conference/>][active]}
        </div>
      </div>
    </div>
    <div className="connection"><Landmark size={22}/><p><b>Consulta à Receita Federal.</b> Com a conexão ativa e a autorização da empresa, o sistema consulta créditos e débitos de CBS. Para o IBS, você informa o saldo do portal do Comitê Gestor. A conferência começa com a cobrança dos tributos e depende do regime da empresa.</p></div>
  </div>
}
