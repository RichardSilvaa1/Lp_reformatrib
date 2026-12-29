import { renderToString } from 'react-dom/server'
import { App } from './App'
import pages from './pages.json'
import { plans } from './plans'

const site = 'https://www.tributarianopreco.com.br'
const name = 'Tributária no Preço'
const org = { '@type':'Organization', '@id':site+'/#empresa', name:'Richard Santos Sistemas e Tecnologia LTDA',
  logo:site+'/avatar.webp', url:site+'/', taxID:'64.982.166/0001-33', areaServed:'BR' }
const publisher = { '@id':org['@id'] }
const web = {'@type':'WebSite','@id':site+'/#site',url:site+'/',name,publisher,inLanguage:'pt-BR'}
const product = {'@type':'SoftwareApplication', name,url:site+'/',applicationCategory:'BusinessApplication',
  operatingSystem:'Web',provider:publisher,inLanguage:'pt-BR',description:pages['/'].description,
  featureList:['Formação do preço de venda','Importação de NF-e em XML, ZIP e PDF','Gestão de créditos de CBS e IBS por fornecedor','Conferência mensal com o Fisco','Importação de planilhas Excel e CSV','Comparação de cenários','Comparação de custos hoje e em 2027','Simulador da reforma tributária até 2033'],
  offers:plans.filter(plan=>plan.cents!==null).map(plan=>({
    '@type':'Offer', name:'Plano '+plan.name, price:(plan.cents/100).toFixed(2),
    priceCurrency:'BRL', url:site+'/#plano-'+plan.id,
    description:[plan.summary, plan.capacity.join(', ')+'.', plan.features.join('. ')+'.'].join(' '),
    priceSpecification:{'@type':'UnitPriceSpecification',price:(plan.cents/100).toFixed(2),priceCurrency:'BRL',unitText:'mês',billingDuration:'P1M'}
  }))}

export function renderAll(template) {
  return Object.entries(pages).map(([path,{title,description,type}])=>{
    const url = site+path
    const image = site+'/compartilhar.webp'
    const post = type === 'BlogPosting'
    const graph = [org, web, {'@type':type,url,name:title,description,inLanguage:'pt-BR',isPartOf:{'@id':web['@id']},
      ...(post ? {headline:title,image,author:publisher,publisher} : {})}]
    if (path==='/') graph.push(product)
    const robots = ['/termos/','/privacidade/'].includes(path) ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'
    const head = [
      '<title>'+title+'</title>',
      '<meta name="description" content="'+description+'">',
      '<link rel="canonical" href="'+url+'">',
      '<meta name="robots" content="'+robots+'">',
      '<meta name="twitter:card" content="summary_large_image">',
      ...Object.entries({title,description,url,image,'image:type':'image/webp','image:alt':name+' • Seu preço de 2027 não pode ser um chute.', 'image:width':1200,'image:height':630,site_name:name,type:post?'article':'website',locale:'pt_BR'})
        .map(([key,value])=>'<meta property="og:'+key+'" content="'+value+'">'),
      '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph})+'</script>'
    ].join('\n')
    const body = renderToString(<App path={path}/>)
    return {path,html:template.replace(/<title>.*?<\/title>/,()=>head).replace('<div id="root"></div>',()=>'<div id="root">'+body+'</div>')}
  })
}
