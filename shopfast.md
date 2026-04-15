# ShopFast - Mini-SQAP de Garantia da Qualidade

## Visão Executiva

Este repositório apresenta uma proposta objetiva de blindagem da plataforma ShopFast contra recorrência de falhas logísticas críticas, tomando como base o incidente ocorrido na Black Friday. O problema central não foi a ausência de interface funcional, mas sim a inexistência de governança de processo capaz de impedir que uma lógica incompleta e arriscada alcançasse produção.

Sob a perspectiva de SQA, conforme a IEEE 730, a falha decorre de ausência de critérios de enforcement no ciclo de integração e entrega. O sistema validou apenas o comportamento visual do cupom na interface, mas não garantiu a consistência da regra de negócio entre desconto concedido, pagamento autorizado e saldo efetivamente disponível. Como consequência, pedidos com inconsistência financeira foram liberados para expedição, comprometendo a Adequação Funcional do software e elevando o Change Failure Rate.

---

## Política do Quality Gate

As regras abaixo constituem o Quality Gate obrigatório deste repositório. Nenhuma alteração poderá ser integrada à branch principal sem que ambas sejam satisfeitas integralmente.

### Regra Imutável 1 — Bloqueio de merge sem validação automatizada da regra crítica de pagamento

É proibido realizar merge na branch principal caso a pipeline de integração contínua não valide automaticamente o cenário de consistência entre cupom, saldo disponível e autorização de pagamento. Toda alteração que afete regras de preço, frete, desconto, pagamento ou liberação de pedido deve obrigatoriamente passar por testes automatizados que comprovem o bloqueio da operação quando houver saldo insuficiente ou pagamento não autorizado.

**Mecanismo de enforcement:** proteção de branch com CI obrigatório e reprovação automática do merge em caso de falha nos testes da regra crítica.

### Regra Imutável 2 — Bloqueio de deploy sem cobertura do cenário de falha logística

É proibido promover versão para produção sem evidência automatizada de que o sistema rejeita pedidos com cupom aplicado quando a condição financeira do pagamento estiver inválida. O pipeline deve impedir o deploy de qualquer build que não contenha teste de aceitação ou teste unitário cobrindo explicitamente o cenário de “cupom válido + pagamento inválido/saldo insuficiente = pedido bloqueado”.

**Mecanismo de enforcement:** pipeline de entrega com stage obrigatório de validação de qualidade, impedindo publicação da versão caso o cenário crítico não esteja coberto e aprovado.

---

## Sumário Executivo de Risco

O erro logístico da Black Friday enquadra-se como risco de **alta probabilidade** e **impacto crítico** na matriz Probabilidade × Impacto. A probabilidade é alta porque regras promocionais, cupons e fluxos de pagamento costumam sofrer alterações frequentes em eventos comerciais, aumentando a chance de mudanças apressadas, regressões e validações incompletas. O impacto é crítico porque o defeito permite expedição indevida de produtos sem lastro financeiro, gerando prejuízo direto, ruptura operacional, retrabalho logístico e dano reputacional.

O SQA documentado neste repositório reduz o Change Failure Rate ao deslocar o controle de qualidade para a origem da mudança, em vez de depender apenas de detecção tardia em produção. As regras de enforcement impedem a promoção de versões que não comprovem, por mecanismo automatizado, a integridade da regra de negócio mais sensível do fluxo comercial. Com isso, a falha deixa de ser apenas “testável” e passa a ser estruturalmente bloqueada pelo processo.

---

## Classificação na Matriz Probabilidade × Impacto

| Risco | Probabilidade | Impacto | Classificação |
|------|---------------|---------|---------------|
| Liberação de pedido com cupom aplicado e pagamento inconsistente | Alta | Crítico | Extremo |

---

## Decisão Técnica de Qualidade

A lógica de validação foi refatorada com foco em Clean Code e isolamento da regra de negócio. A decisão adotada foi remover dependências nocivas da regra crítica, separando a validação financeira da camada de interface e de integrações externas. Dessa forma, a decisão de aprovar ou bloquear o pedido passa a ser tomada por uma função de domínio explícita, previsível, testável e independente de framework.

Essa abordagem reduz acoplamento, facilita auditoria, melhora legibilidade e assegura que a regra central do negócio não fique escondida em controladores, handlers visuais ou efeitos colaterais de interface.

---

## Estrutura do Repositório

```text
src/domain/order/validateOrderWithCoupon.js
tests/validateOrderWithCoupon.test.js