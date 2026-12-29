import {useState} from 'react'
import {Info, RotateCcw, Calculator, Percent} from 'lucide-react'
import {CTA,money} from './UI'

const initial=['72,00','15','25']
const labels=['Custo por unidade','Impostos e taxas sobre a venda','Margem desejada']
function read(value){
  const raw=value.trim()
  if(/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(raw)) return Number(raw.replaceAll('.','').replace(',','.'))
  return /^\d+([,.]\d{1,2})?$/.test(raw)?Number(raw.replace(',','.')):NaN
}

export function CalculatorSection(){
  const [values,setValues]=useState(initial)
  const [cost,tax,margin]=values.map(read)
  const invalidCost=!(cost>0 && cost<1e9)
  const invalidPercent=!Number.isFinite(tax+margin)
  const over=tax+margin>=100
  const error=invalidCost?'Informe um custo entre R$ 0,01 e R$ 999.999.999,99, com até duas casas decimais.'
    : invalidPercent?'Use percentuais positivos ou zero, com até duas casas decimais.'
    : over?'A soma dos impostos, taxas e margem precisa ser menor que 100%.':''
  const price=cost/(1-(tax+margin)/100)
  const parts=[100-tax-margin,tax,margin]
  return <section className="calc-block section wrap" id="calculadora">
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
      <div>
        <span className="eyeline"><Calculator size={17}/> Sem cadastro</span>
        <h2>Calculadora de <em>preço de venda</em></h2>
        <p className="copy">Digite o custo e os percentuais. Veja quanto cobrar para chegar à margem que você escolheu.</p>
        <div className="fields">
          {labels.map((label,i)=><label key={label}>{label}
            <span className="input-wrap">{!i&&<span>R$</span>}
              <input type="text" inputMode="decimal" value={values[i]} maxLength={20}
                aria-describedby="erro" aria-invalid={i===0?invalidCost:over||!Number.isFinite(read(values[i]))}
                onChange={e=>setValues(values.map((v,k)=>k===i?e.target.value:v))}/>
              {!!i&&<Percent size={17}/>}
            </span></label>)}
        </div>
        <p role="alert" id="erro">{error}</p>
        <button className="reset" onClick={()=>setValues(initial)}><RotateCcw size={16}/>Restaurar exemplo</button>
      </div>
      <div className="result">
        <div aria-live="polite">
          <span>Preço de venda por unidade</span>
          <output>{error?'—':money(price)}</output>
          <div className="breakdown" aria-hidden="true">
            {!error&&parts.map((n,i)=><i key={i} style={{width:n+'%'}}/>)}
          </div>
          {['Custo','Impostos e taxas','Lucro estimado'].map((name,i)=><div key={name} className="line">
            <span><i/>{name}</span><output>{error?'—':money(price*parts[i]/100)}</output>
          </div>)}
        </div>
        <p className="flex gap-2 items-start"><Info size={17}/>Conta simplificada. Não calcula CBS, IBS nem créditos.</p>
        <h3>Compare este produto com 2027</h3>
        <CTA position="calculadora"/>
      </div>
    </div>
  </section>
}
