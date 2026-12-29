export const plans = [
  {
    id: 'basico',
    name: 'Básico',
    cents: 4990,
    summary: 'Para formar o preço e acompanhar os custos de uma empresa.',
    capacity: ['500 produtos', '1 empresa', '1 pessoa', '10 notas por mês'],
    features: ['Calculadora, biblioteca e calendário', 'Simulações salvas', 'Cadastro e comparação de fornecedores', 'Relatórios de custo, margem e lucro', 'Notas de compra em XML']
  },
  {
    id: 'profissional',
    name: 'Profissional',
    cents: 9990,
    summary: 'Para quem recebe muitas notas e quer planejar a transição da reforma tributária.',
    capacity: ['1.000 produtos', '5 empresas', '2 pessoas', '1.000 notas por mês'],
    features: ['Tudo do Básico, incluindo XML', 'Notas em ZIP e PDF', 'Importação de planilhas', 'Gestão de créditos de CBS e IBS', 'Simulador da reforma até 2033', 'Comparação de cenários', 'Todos os relatórios']
  },
  {
    id: 'contador',
    name: 'Contador',
    cents: null,
    summary: 'Para escritórios contábeis e grupos que acompanham várias empresas.',
    capacity: ['Empresas, pessoas, produtos e notas sob medida'],
    features: ['Tudo do Profissional', 'Visão consolidada da carteira']
  }
]

