import { Store, Files, BriefcaseBusiness, Check, FileUp, CreditCard } from 'lucide-react'
import { CTA, ContactCTA, money } from './UI'
import { plans } from './plans'
import './plans.css'

const icons = { basico: Store, profissional: Files, contador: BriefcaseBusiness }

function PlanCard({ plan }) {
  const Icon = icons[plan.id]
  const pro = plan.id === 'profissional'
  return <article className={pro?'tier tier-pro':'tier'} id={'plano-'+plan.id} aria-labelledby={'title-'+plan.id}>
    <div className="tier-heading">
      <Icon size={23} strokeWidth={1.75}/>
      <h3 id={'title-'+plan.id}>{plan.name}</h3>
      {pro && <span>ZIP e PDF</span>}
      {plan.id==='contador' && <span>Personalizado</span>}
    </div>
    <p className="tier-summary">{plan.summary}</p>
    <div className="tier-price">
      {plan.cents !== null
        ? <><strong>{money(plan.cents/100)}</strong><span>/mês</span></>
        : <strong className="quote">Sob consulta</strong>}
    </div>
    {plan.cents !== null
      ? <CTA position={'plano_'+plan.id} label={'Assinar '+plan.name} plan={plan.id}/>
      : <ContactCTA/>}
    <ul className="tier-capacity">{plan.capacity.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul>
    <ul className="tier-includes">{plan.features.map(item=><li key={item}><Check size={17}/>{item}</li>)}</ul>
  </article>
}

export function Plans() {
  return <section id="planos" className="wrap section pricing" aria-labelledby="pricing-title">
    <div className="intro-title">
      <span className="eyeline">Planos e preços</span>
      <h2 id="pricing-title">Escolha o plano para <em>seu negócio.</em></h2>
    </div>
    <div className="trial-banner" id="teste">
      <span className="trial-icon"><FileUp size={26} strokeWidth={1.7}/></span>
      <div><h3>Teste com 1 nota em XML e até 5 produtos</h3>
        <p>Sem cartão e sem prazo. O teste inclui 1 empresa e 1 pessoa. Assine quando quiser ampliar os limites ou liberar mais recursos.</p></div>
      <CTA position="teste_xml" label="Testar com meu XML"/>
    </div>
    <div className="plan-grid">{plans.map(plan=><PlanCard key={plan.id} plan={plan}/>)}</div>
    <p className="billing-note"><CreditCard size={18}/>Pagamento mensal por Pix ou cartão.</p>
  </section>
}
