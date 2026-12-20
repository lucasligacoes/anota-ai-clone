// Dados compartilhados do clone Anota Aí — Lanche do Zé (loja fictícia)
// Cliente (index.html) e Painel (admin.html) leem e escrevem no mesmo localStorage.
(function () {
  var KEY = 'anotaCloneV2';

  function seed() {
    return {
      store: {
        name: 'Lanche do Zé',
        slogan: 'Lanches artesanais feitos na hora',
        about: 'O Lanche do Zé é uma lanchonete de bairro em Honório Gurgel. Aqui tudo é feito na hora: lanches artesanais, pizzas, porções, bebidas geladas e sobremesas. Peça pelo site ou pelo WhatsApp e receba em casa, quentinho.',
        reviewList: [
          { name: 'Mariana S.', text: 'O X-Tudo é o melhor da região, chega quentinho e rápido.' },
          { name: 'Carlos H.', text: 'Pizza calabresa muito boa e preço justo. Virei cliente fiel.' },
          { name: 'Juliana P.', text: 'Peço toda semana, o açaí é cremoso demais. Recomendo!' }
        ],
        address: 'Rua das Palmeiras, 123 — Honório Gurgel, Rio de Janeiro/RJ',
        phone: '(21) 99999-0000',
        whatsapp: '5521999990000',
        rating: 4.8,
        reviews: 312,
        deliveryTime: '30–45 min',
        deliveryTimeMin: 30, deliveryTimeMax: 45,
        deliveryModes: { delivery: true, pickup: true, dineIn: false },
        deliveryRadiusKm: 0, // 0 = entrega só por bairro; maior que 0 = raio em km
        unavailablePeriods: [], // {title, desc, start: 'AAAA-MM-DD', end: 'AAAA-MM-DD'}
        sounds: true, printOnNewOrder: false, robotEnabled: true,
        primaryColor: '#e63946',
        welcomeMsg: 'Olá! Seja bem-vindo(a)! Faça seu pedido por aqui 👇',
        closedMsg: 'No momento estamos fechados. Volte no nosso horário de funcionamento!',
        minOrder: 15,
        freeDeliveryAbove: 50,
        paymentMethods: { pix: true, cardOnline: true, cardDelivery: true, cashDelivery: true, nupay: true, googlePay: true, applePay: true },
        hours: { // 0=dom ... 6=sáb ; null = fechado
          0: { open: '18:00', close: '23:00' },
          1: { open: '11:00', close: '23:00' },
          2: { open: '11:00', close: '23:00' },
          3: { open: '11:00', close: '23:00' },
          4: { open: '11:00', close: '23:00' },
          5: { open: '11:00', close: '23:59' },
          6: { open: '11:00', close: '23:59' }
        },
        deliveryFees: [ // por bairro
          { bairro: 'Honório Gurgel', fee: 3 },
          { bairro: 'Turiaçu', fee: 4 },
          { bairro: 'Rocha Miranda', fee: 5 },
          { bairro: 'Madureira', fee: 6 },
          { bairro: 'Engenheiro Leal', fee: 6 },
          { bairro: 'Vaz Lobo', fee: 7 },
          { bairro: 'Outro bairro', fee: 10 }
        ]
      },
      categories: [
        { id: 'lanches', name: 'Lanches' },
        { id: 'pizzas', name: 'Pizzas' },
        { id: 'porcoes', name: 'Porções' },
        { id: 'bebidas', name: 'Bebidas' },
        { id: 'sobremesas', name: 'Sobremesas' }
      ],
      items: [
        { id: 'x-burger', cat: 'lanches', name: 'X-Burger', desc: 'Pão brioche, hambúrguer 150g, queijo prato, alface, tomate e maionese da casa.', price: 22.9, img:  'x-burger.webp', available: true, badges: [] },
        { id: 'x-frango', cat: 'lanches', name: 'X-Frango', desc: 'Pão brioche, filé de frango grelhado, queijo, alface, tomate e milho verde.', price: 21.9, img:  'x-frango.webp', available: true, badges: [] },
        { id: 'x-tudo', cat: 'lanches', name: 'X-Tudo', desc: 'Pão brioche, 2 hambúrgueres, queijo, presunto, ovo, bacon, alface, tomate e batata palha.', price: 29.9, img:  'x-tudo.webp', available: true, badges: ['Mais pedido'] },
        { id: 'dog', cat: 'lanches', name: 'Cachorro-Quente', desc: 'Pão de hot dog, salsicha, molho de tomate, milho, ervilha, batata palha e queijo ralado.', price: 14.9, img:  'cachorro-quente.webp', available: true, badges: [] },
        { id: 'pizza-calabresa', cat: 'pizzas', name: 'Pizza Calabresa', desc: 'Molho de tomate, muçarela, calabresa, cebola e orégano. 8 fatias.', price: 44.9, img:  'pizza-calabresa.webp', available: true, badges: [] },
        { id: 'pizza-marguerita', cat: 'pizzas', name: 'Pizza Marguerita', desc: 'Molho de tomate, muçarela, tomate fresco, manjericão e azeite. 8 fatias.', price: 42.9, img:  'pizza-marguerita.webp', available: true, badges: ['Vegetariana'] },
        { id: 'pizza-portuguesa', cat: 'pizzas', name: 'Pizza Portuguesa', desc: 'Molho de tomate, muçarela, presunto, ovo, cebola, azeitona e orégano. 8 fatias.', price: 46.9, img:  'pizza-portuguesa.webp', available: true, badges: [] },
        { id: 'batata-frita', cat: 'porcoes', name: 'Batata Frita', desc: 'Porção de batata frita crocante com sal e páprica. 300g.', price: 16.9, img:  'batata-frita.webp', available: true, badges: ['Vegetariana'] },
        { id: 'batata-cheddar', cat: 'porcoes', name: 'Batata com Cheddar e Bacon', desc: 'Batata frita com molho cheddar cremoso e bacon crocante. 350g.', price: 24.9, img:  'batata-cheddar-bacon.webp', available: true, badges: ['Mais pedido'] },
        { id: 'nuggets', cat: 'porcoes', name: 'Nuggets de Frango', desc: '10 unidades de nuggets crocantes com molho barbecue.', price: 18.9, img:  'nuggets.webp', available: true, badges: [] },
        { id: 'refri', cat: 'bebidas', name: 'Refrigerante Lata 350ml', desc: 'Coca-Cola, Guaraná Antarctica ou Fanta Laranja. Gelado.', price: 5.9, img:  'refrigerante.webp', available: true, badges: [] },
        { id: 'guarana', cat: 'bebidas', name: 'Guaraná 1 Litro', desc: 'Guaraná Antarctica 1 litro, gelado.', price: 8.9, img:  'guarana.webp', available: true, badges: [] },
        { id: 'suco', cat: 'bebidas', name: 'Suco Natural 500ml', desc: 'Laranja, maracujá ou limonada suíça. Feito na hora.', price: 9.9, img:  'suco-natural.webp', available: true, badges: [] },
        { id: 'milkshake', cat: 'bebidas', name: 'Milkshake 400ml', desc: 'Chocolate, morango ou baunilha com chantilly.', price: 14.9, img:  'milkshake.webp', available: true, badges: [] },
        { id: 'pudim', cat: 'sobremesas', name: 'Pudim de Leite', desc: 'Fatia de pudim de leite com calda de caramelo.', price: 9.9, img:  'pudim.webp', available: true, badges: [] },
        { id: 'acai-300', cat: 'sobremesas', name: 'Açaí 300ml', desc: 'Açaí cremoso com granola e banana.', price: 14.9, img:  'acai-300ml.webp', available: true, badges: [] },
        { id: 'acai-500', cat: 'sobremesas', name: 'Açaí 500ml', desc: 'Açaí cremoso com granola, banana, leite ninho e calda de chocolate.', price: 19.9, img:  'acai.webp', available: true, badges: [] }
      ],
      addons: [
        { id: 'ad-bacon', name: 'Bacon extra', price: 4 },
        { id: 'ad-queijo', name: 'Queijo extra', price: 3 },
        { id: 'ad-catupiry', name: 'Catupiry', price: 4 },
        { id: 'ad-cheddar', name: 'Cheddar cremoso', price: 4 },
        { id: 'ad-ovo', name: 'Ovo', price: 2.5 },
        { id: 'ad-talheres', name: 'Talheres descartáveis', price: 0 }
      ],
      orders: [], // {id, number, createdAt, customer{name,phone}, type:'delivery'|'pickup', address{...}, items[{itemId,name,price,qty,addons[],obs}], subtotal, discount, deliveryFee, total, payment, changeFor, scheduled, status, history[]}
      nextOrderNumber: 1001,
      drivers: [ // entregadores de exemplo — demonstração
        { id: 'drv-1', name: 'João Entregador', phone: '(21) 98888-1111', vehicle: 'Moto — Honda CG 160', active: true },
        { id: 'drv-2', name: 'Maria Entregadora', phone: '(21) 97777-2222', vehicle: 'Bike', active: true }
      ],
      tables: [
        { id: 'mesa-1', name: 'Mesa 1', status: 'livre', items: [] },
        { id: 'mesa-2', name: 'Mesa 2', status: 'livre', items: [] },
        { id: 'mesa-3', name: 'Mesa 3', status: 'livre', items: [] },
        { id: 'mesa-4', name: 'Mesa 4', status: 'livre', items: [] },
        { id: 'mesa-5', name: 'Mesa 5', status: 'livre', items: [] },
        { id: 'mesa-6', name: 'Mesa 6', status: 'livre', items: [] },
        { id: 'balcao', name: 'Balcão', status: 'livre', items: [] }
      ]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var d = seed();
    save(d);
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function reset() { localStorage.removeItem(KEY); return load(); }

  function brl(v) { return 'R$ ' + Number(v).toFixed(2).replace('.', ','); }
  function isOpen(store) {
    var now = new Date();
    var todayStr = now.toISOString().slice(0, 10);
    var unav = (store.unavailablePeriods || []).find(function (p) { return todayStr >= p.start && todayStr <= p.end; });
    if (unav) return { open: false, label: 'Fechado: ' + unav.title };
    var h = store.hours[now.getDay()];
    if (!h) return { open: false, label: 'Fechado hoje' };
    var t = now.getHours() * 60 + now.getMinutes();
    function mins(s) { var p = s.split(':'); return (+p[0]) * 60 + (+p[1]); }
    var o = mins(h.open), c = mins(h.close);
    if (c === 0) c = 1440;
    if (t >= o && t < c) return { open: true, label: 'Aberto agora · fecha às ' + h.close };
    if (t < o) return { open: false, label: 'Abre hoje às ' + h.open };
    return { open: false, label: 'Fechado · abre amanhã às ' + (store.hours[(now.getDay() + 1) % 7] ? store.hours[(now.getDay() + 1) % 7].open : '—') };
  }

  window.AnitaClone = { load: load, save: save, reset: reset, brl: brl, isOpen: isOpen, KEY: KEY };
})();
