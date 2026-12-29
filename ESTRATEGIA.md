# Estratégia comercial do Tributária no Preço

## Oferta

O teste permite conferir o custo e simular o preço de até 5 produtos com uma nota de compra real. O cliente pode rever os resultados sem prazo e só paga ao confirmar a assinatura.

| Oferta | Mensalidade | Produtos | Empresas | Pessoas | Notas de compra |
| --- | --- | --- | --- | --- | --- |
| Teste sem cartão | Sem cobrança | Até 5 | 1 | 1 | 1 nota em XML no total |
| Básico | R$ 49,90 | 500 | 1 | 1 | 10 por mês em XML |
| Profissional | R$ 99,90 | 1.000 | 5 | 2 | 1.000 por mês em XML, ZIP ou PDF |
| Contador | Sob consulta | A combinar | A combinar | A combinar | A combinar |

A assinatura vale para as empresas em que o cliente é proprietário.

## Quando recomendar cada plano

- **Básico** para quem precisa importar a segunda nota ou cadastrar o sexto produto. Mostrar o valor das simulações salvas, da comparação de fornecedores e dos relatórios de custo, margem e lucro.
- **Profissional** para quem recebe mais de 10 notas por mês, trabalha com outra pessoa ou gerencia até 5 empresas. Mostrar também quando o cliente precisar de ZIP, PDF, planilhas, gestão de créditos de CBS e IBS, simulação até 2033, comparação de cenários ou todos os relatórios.
- **Contador** para escritórios e grupos que precisam de visão consolidada da carteira ou de limites personalizados. No WhatsApp, perguntar quantas empresas, pessoas, notas por mês e produtos a proposta deve atender.

## Jornada recomendada

1. Permitir que o cliente revise os itens da primeira nota e escolha até 5 produtos. Se o XML tiver mais itens, evitar exigir edição do arquivo.
2. Contar a nota apenas após a confirmação da importação. Preservar o acesso aos resultados do teste sem data de expiração.
3. Apresentar a oferta quando o cliente solicitar um recurso ou ultrapassar um limite. Exibir a mensalidade antes da confirmação e preservar o cadastro na troca de plano.

### Mensagem sugerida ao importar a segunda nota

Você já usou a nota incluída no teste. Para importar até 10 notas em XML por mês, assine o Básico por R$ 49,90 mensais. Seus resultados continuam disponíveis para consulta sem prazo.

## Antes da publicação

- Preencher o campo sistema em public/config.js. As escolhas do Básico e do Profissional seguem para /criar-conta com o parâmetro plano. Essa escolha não autoriza cobrança. Enquanto a URL estiver vazia, o visitante pode ver uma demonstração ou falar com a equipe.
- Validar cadastro, seleção do plano, confirmação de pagamento e limites em ambiente de teste. Conferir a mensagem do WhatsApp do Contador sem enviar dados fiscais.

## Como medir

Acompanhar quantas pessoas importam a primeira nota, consultam o resultado e solicitam a próxima importação. Separar as assinaturas por plano e os contatos de escritórios. Só ativar a medição com consentimento e manter XML, CNPJ, nomes de produtos e valores fiscais fora das plataformas de marketing.
