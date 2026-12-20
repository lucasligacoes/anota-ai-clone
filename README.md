# Clone Anota Aí — Lanche do Zé

Clone funcional do Anota Aí (anota.ai), construído em 2026-12-19 a pedido da Heidi, que achou o
cardápio digital anterior (Lanche do Zé) incompleto. Loja fictícia — nenhum negócio real.
Auditoria de 2026-12-20: o que era simulação virou função de verdade (ver "O que é de verdade"
abaixo). Variantes com o mesmo código: `../anota-ai-clone-ramos/restaurante-pensao/` (Restaurante
Sabor da Casa) e `../anota-ai-clone-ramos/doceria/` (Doces da Tati).

## Arquivos

- `index.html` — **Cardápio digital do cliente** (pedido.anota.ai): cabeçalho da loja (avaliação,
  tempo de entrega, pedido mínimo, aberto/fechado por horário), banner de promoções, busca,
  categorias em abas, itens com foto/preço/selos, detalhe do item com adicionais e observações,
  sacola, checkout (entrega x retirada, endereço com taxa por bairro, agendamento,
  pagamento Pix/cartão na entrega/dinheiro com troco), confirmação com QR Pix REAL (gerado da
  chave Pix da loja — ver abaixo), acompanhamento do pedido (linha do tempo), Meus pedidos com
  Repetir Pedido, e demonstração do Atendente Virtual (etiquetada como demonstração).
  Depois do cardápio, duas seções de venda: "Por que ter o seu cardápio digital" (vantagens:
  pagamento único sem mensalidade, sem comissão por pedido, pedido direto no WhatsApp, o
  cliente é da loja, o dono muda preço e prato no painel) e "Como funciona pra você"
  (a gente configura tudo com os dados da loja — do iFood se tiver, copiado na mão se não
  tiver — e o dono recebe o painel).
- `admin.html` — **Painel do restaurante** (login demo: `admin` / `1234`): Dashboard (pedidos,
  faturamento e ticket médio do dia, vendas por dia), Pedidos em kanban por etapa (Novo → Em
  preparo → Pronto → A caminho → Entregue/Cancelado) com detalhe e impressão, Cardápio
  (criar/editar/excluir itens e categorias, ligar/desligar disponibilidade, reordenar
  categorias e itens, disponibilidade por dias e horários, CADASTRO EM MASSA: colar uma lista
  "Nome — R$ 12,90" e criar tudo de uma vez), Mesas e comandas (App Garçom simplificado),
  Clientes, Recuperador (só com dados reais: carrinhos abandonados com contato e clientes sem
  pedir há 30+ dias, com botão de mandar no WhatsApp), Configurações (dados da loja, chave Pix
  da loja, link do iFood, horários por dia, taxa por bairro, pedido mínimo, entrega grátis,
  formas de pagamento, tempo de entrega, formas de entrega, período de indisponibilidade,
  som/impressão/robô, cor e mensagens do cardápio, restaurar padrão).
- `data.js` — dados e regras compartilhados (localStorage `anotaCloneV2`): loja, categorias,
  17 itens com fotos reais, adicionais, pedidos, mesas, carrinhos abandonados.
- `qrcode.js` — gerador de QR Code (MIT, Kazuhiko Arase) usado pelo Pix real.
- `img/` — 17 fotos reais de comida.
- `PESQUISA-ANOTA-AI.md` — funções levantadas do Anota Aí real + nota da auditoria 2026-12-20.
- `supabase-config.js` — **onde a loja liga o servidor**: 2 campos (URL do projeto +
  chave anon). Vazio = modo só neste aparelho.
- `backend.js` — sincronização com o Supabase (plano grátis): pedidos, cardápio e
  configurações em tempo real entre aparelhos; sem configuração, não faz nada.
- `supabase-schema.sql` — tabelas para colar no SQL Editor do Supabase.
- `GUIA-SERVIDOR-GRATIS.md` — passo a passo em português para criar a conta grátis,
  criar o projeto, rodar o SQL e colar as 2 chaves (10 minutos, uma vez só).

## O que é de verdade (auditoria 2026-12-20)

- **Pedido no WhatsApp:** ao confirmar o pedido, o site abre o wa.me da loja com o pedido
  completo já escrito (itens, quantidades, preços, total, nome, endereço e pagamento). Pedido
  com Pix mostra o botão "Já paguei — enviar pedido no WhatsApp". Na tela de acompanhamento há
  o botão "Enviar pedido no WhatsApp da loja". No painel, "Registrar pedido do WhatsApp" cola a
  mensagem que chegou e joga o pedido no Kanban.
- **Pix real:** o QR Code e o código copia-e-cola são gerados do payload EMV BR Code com a
  chave Pix cadastrada no painel (Configurações → Pix da loja). Sem chave cadastrada, a tela
  avisa que a loja ainda não configurou a chave Pix e oferece pagar na entrega. O dinheiro cai
  direto na conta da loja — o site não toca no dinheiro nem simula pagamento.
- **Kanban real:** pedidos do site caem na coluna "Novo", com som de aviso (se ligado) e
  impressão automática (se ligada). Status Novo → Em preparo → Pronto → A caminho → Entregue,
  tudo salvo no navegador.
- **Voz falando os pedidos:** quando chega um pedido novo, o painel FALA o pedido em
  voz alta em português ("Novo pedido! Dois X-burger, uma Coca. Total trinta e oito
  reais e oitenta centavos."), usando a voz do próprio navegador — sem arquivo de
  áudio e sem servidor. Liga/desliga em Configurações → "Voz falando os pedidos"
  (padrão: ligada). Não faz nada se o navegador não tiver voz.
- **iFood honesto:** não existe importação automática (não há API pública do iFood). No painel,
  Configurações → iFood guarda o link da loja e explica isso; em Cardápio → "Cadastro em massa"
  o dono cola a lista de itens com preços e cadastra tudo de uma vez. Na venda, a promessa é:
  se o comprador tem iFood, a gente copia o cardápio de lá na mão; se não tem, cadastra tudo.
- **Recuperador real:** mostra só carrinhos abandonados de verdade (nome + WhatsApp digitados
  no checkout) e clientes de verdade sem pedir há 30 dias ou mais. As listas de exemplo
  (Ana Souza, Carlos Henrique etc.) foram apagadas.
- **Sem pagamento online falso:** cartão online, NuPay, Google Pay e Apple Pay foram removidos
  do checkout, do robô e do painel — precisam de provedor de pagamento e não funcionam num
  site sem servidor. O painel explica isso. Só existem Pix online, cartão na entrega e
  dinheiro na entrega.

## Como usar

1. Abra `index.html` no celular ou computador.
2. Monte um pedido, finalize com Pix (QR e código reais, da chave Pix cadastrada) e acompanhe
   o status. O pedido é enviado para o WhatsApp da loja.
3. Abra `admin.html`, entre com `admin` / `1234`, veja o pedido na coluna "Novo" e avance o
   status — o cliente vê a mudança na tela de acompanhamento.
4. Tudo é salvo no navegador (localStorage). Para zerar a demonstração: Painel →
   Configurações → "Restaurar padrão".

## Servidor grátis (Supabase) — pedidos em tempo real, em qualquer aparelho

Sem servidor, o painel só vê pedidos feitos no mesmo navegador/aparelho
(localStorage). Com o servidor ligado (plano grátis do Supabase, sem cartão),
o pedido feito no celular do cliente **aparece sozinho no painel**, em tempo
real, em qualquer aparelho — e o cardápio que o dono muda no painel muda na
hora no site do cliente. Como ligar: seguir o `GUIA-SERVIDOR-GRATIS.md`
(criar a conta grátis, rodar o `supabase-schema.sql`, colar a URL e a chave
anon no `supabase-config.js`, publicar de novo). Sem preencher nada, o site
continua funcionando só neste aparelho e diz isso no painel — nada é fingido.
A conta do Supabase precisa ser criada com o e-mail do dono da loja (não dá
para usar e-mail descartável: o projeto guarda os dados da loja).

## O que NÃO tem (e por quê)

- Cupons e desconto no Pix: a Heidi PROIBIU. Não existe código de cupom nem de desconto em
  lugar nenhum do clone.
- Robô de WhatsApp de verdade: precisa de integração com o WhatsApp Business — impossível num
  site estático. Há uma página de demonstração da conversa em `index.html` → "Atendente virtual",
  etiquetada como demonstração, e o painel diz isso com todas as letras. O "Atendente virtual"
  do painel é só o atendente dentro do site, não um robô no WhatsApp. O servidor NÃO resolve
  isso: o robô precisa da API oficial do WhatsApp Business (conta de desenvolvedor da Meta).
- Importação automática do iFood: não há API pública — ver "iFood honesto" acima.
- Pagamento online (cartão online, carteiras digitais): precisa de provedor de pagamento e
  servidor — ver "Sem pagamento online falso" acima. O servidor NÃO resolve isso: o cartão
  online precisa da conta da loja no Mercado Pago ou Stripe.
- Pedidos de vários aparelhos no mesmo painel **sem servidor**: o painel só vê pedidos feitos no mesmo
  navegador/aparelho (localStorage). Num site sem servidor não há como o pedido feito no
  celular do cliente aparecer no computador da loja — por isso o pedido vai para o WhatsApp
  da loja, e o dono registra no painel pelo botão "Registrar pedido do WhatsApp". **Com o
  servidor ligado (ver acima), isso funciona: o pedido cai no painel sozinho.**
- Entregador real, anúncios no Google, campanhas e KDS: funções do Anota Aí real que não
  existem aqui (o painel de entregadores foi esvaziado — não há entregadores de exemplo).
