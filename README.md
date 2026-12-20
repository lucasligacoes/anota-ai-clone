# Clone Anota Aí — Lanche do Zé (demonstração)

Clone funcional do Anota Aí (anota.ai), construído em 2026-12-19 a pedido da Heidi, que achou o
cardápio digital anterior (Lanche do Zé) incompleto. Loja fictícia — nenhum negócio real.

## Arquivos

- `index.html` — **Cardápio digital do cliente** (pedido.anota.ai): cabeçalho da loja (avaliação,
  tempo de entrega, pedido mínimo, aberto/fechado por horário), banner de promoções, busca,
  categorias em abas, itens com foto/preço/selos, detalhe do item com adicionais e observações,
  sacola, checkout (entrega x retirada, endereço com taxa por bairro, agendamento,
  pagamento Pix/cartão/dinheiro com troco), confirmação com QR Pix (demonstração), acompanhamento
  do pedido (linha do tempo), Meus pedidos com Repetir Pedido, e demonstração do Atendente Virtual.
  Depois do cardápio, duas seções de venda: "Por que ter o seu cardápio digital" (vantagens:
  pagamento único sem mensalidade, sem comissão por pedido, pedido direto no WhatsApp, o
  cliente é da loja, o dono muda preço e prato no painel, atendente virtual) e "Como funciona
  pra você" (a gente configura tudo com os dados da loja — do iFood se tiver, na mão se não
  tiver — e o dono recebe o painel).
- `admin.html` — **Painel do restaurante** (login demo: `admin` / `1234`): Dashboard (pedidos,
  faturamento e ticket médio do dia, vendas por dia), Pedidos em kanban por etapa (Novo → Em
  preparo → Pronto → A caminho → Entregue/Cancelado) com detalhe e impressão, Cardápio
  (criar/editar/excluir itens e categorias, ligar/desligar disponibilidade, reordenar
  categorias e itens, disponibilidade por dias e horários), Mesas e comandas (App Garçom simplificado), Clientes, Configurações
  (dados da loja, horários por dia, taxa por bairro, pedido mínimo, entrega grátis,
  formas de pagamento, tempo de entrega, formas de entrega, período de indisponibilidade,
  som/impressão/robô, cor e mensagens do cardápio, restaurar padrão).
- `data.js` — dados e regras compartilhados (localStorage `anotaCloneV2`): loja, categorias,
  17 itens com fotos reais, adicionais, pedidos, mesas.
- `img/` — 17 fotos reais de comida.
- `PESQUISA-ANOTA-AI.md` — funções levantadas do Anota Aí real.

## Como usar

1. Abra `index.html` no celular ou computador.
2. Monte um pedido, finalize com Pix (demonstração) e acompanhe o status.
3. Abra `admin.html`, entre com `admin` / `1234`, veja o pedido na coluna "Novo" e avance o
   status — o cliente vê a mudança na tela de acompanhamento.
4. Tudo é salvo no navegador (localStorage). Para zerar a demonstração: Painel →
   Configurações → "Restaurar padrão".
## O que NÃO tem (e por quê)

- Cupons e desconto no Pix: a Heidi PROIBIU. Não existe código de cupom nem de desconto em
  lugar nenhum do clone — o README antigo dizia que tinha, estava errado.
- Robô de WhatsApp de verdade: precisa de integração com o WhatsApp Business — impossível num
  site estático. Há uma página de demonstração da conversa em `index.html` → "Atendente virtual".
- Pagamento online real e integração com iFood: precisariam de backend e contas reais.
