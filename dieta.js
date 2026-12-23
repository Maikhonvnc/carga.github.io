/* Carga — Plano alimentar (do PDF da nutricionista) e tabela de alimentos.
   Macros por 100 g como o alimento é comido (cozido/pronto), da TACO; whey, pasta de amendoim,
   Rap10, goma de tapioca e requeijão light pela média dos rótulos; macarrão e tilápia pela USDA.
   un: 'g' (gramas), 'ml' ou 'un' (unidades de gUn gramas).
   f: quanto se compra por unidade comida (arroz 0,4 = 100 g cozido sai de 40 g cru; carne 1,33 = perde 25%;
      fruta com casca > 1). Sem f = 1. */
'use strict';

const META_AGUA = 2200; // ml por dia
const SECOES_NUT = ['Hortifruti', 'Frutas', 'Carnes', 'Padaria', 'Mercearia', 'Ovos e laticínios', 'Suplementos'];

const ALIMENTOS = {
  arroz:      { nome: 'Arroz branco', sec: 'Mercearia', un: 'g', m: [128, 2.5, 28.1, 0.2], f: 0.4 },
  feijao:     { nome: 'Feijão carioca', sec: 'Mercearia', un: 'g', m: [76, 4.8, 13.6, 0.5], f: 0.42 },
  macarrao:   { nome: 'Macarrão', sec: 'Mercearia', un: 'g', m: [158, 5.8, 30.9, 0.9], f: 0.44 },
  milho:      { nome: 'Milho verde', sec: 'Mercearia', un: 'g', m: [98, 3.2, 17.1, 2.4] },
  tapioca:    { nome: 'Goma de tapioca', sec: 'Mercearia', un: 'g', m: [240, 0, 59, 0] },
  aveia:      { nome: 'Aveia em flocos', sec: 'Mercearia', un: 'g', m: [394, 13.9, 66.6, 8.5] },
  amendoim:   { nome: 'Pasta de amendoim', sec: 'Mercearia', un: 'g', m: [588, 25, 20, 50] },
  cuscuz:     { nome: 'Cuscuz de milho', nomeCompra: 'Flocão de milho', sec: 'Mercearia', un: 'g', m: [113, 2.2, 25.3, 0.7], f: 0.5 },
  cafe:       { nome: 'Café', nomeCompra: 'Café em pó', sec: 'Mercearia', un: 'ml', m: [9, 0.7, 1.5, 0.1], f: 0.05 },

  frango:     { nome: 'Filé de frango', sec: 'Carnes', un: 'g', m: [159, 32, 0, 2.5], f: 1.33 },
  patinho:    { nome: 'Patinho', sec: 'Carnes', un: 'g', m: [219, 35.9, 0, 7.3], f: 1.33 },
  alcatra:    { nome: 'Alcatra', sec: 'Carnes', un: 'g', m: [241, 31.9, 0, 11.6], f: 1.33 },
  coxao:      { nome: 'Coxão mole', sec: 'Carnes', un: 'g', m: [219, 32.4, 0, 8.9], f: 1.33 },
  mignon:     { nome: 'Filé mignon', sec: 'Carnes', un: 'g', m: [220, 32.8, 0, 8.8], f: 1.33 },
  tilapia:    { nome: 'Filé de tilápia', sec: 'Carnes', un: 'g', m: [128, 26.2, 0, 2.7], f: 1.33 },
  figado:     { nome: 'Fígado bovino', sec: 'Carnes', un: 'g', m: [225, 29.9, 4.2, 9], f: 1.33 },
  acem:       { nome: 'Acém', sec: 'Carnes', un: 'g', m: [212, 26.7, 0, 10.9], f: 1.33 },

  pao_frances:{ nome: 'Pão francês', sec: 'Padaria', un: 'un', gUn: 50, m: [300, 8, 58.6, 3.1] },
  pao_forma:  { nome: 'Pão de forma', sec: 'Padaria', un: 'un', gUn: 20, nu: 'fatias', m: [253, 12, 44.1, 2.7] },
  pao_queijo: { nome: 'Pão de queijo pequeno', sec: 'Padaria', un: 'un', gUn: 20, m: [363, 5.1, 34.2, 24.6] },
  rap10:      { nome: 'Rap10', sec: 'Padaria', un: 'un', gUn: 40, m: [290, 7.8, 52.5, 5.5], pac: [10, 'pacote', 'pacotes'] },

  ovo:        { nome: 'Ovo', sec: 'Ovos e laticínios', un: 'un', gUn: 50, m: [146, 13.3, 0.6, 9.5], pac: [12, 'dúzia', 'dúzias'] },
  mussarela:  { nome: 'Queijo mussarela', sec: 'Ovos e laticínios', un: 'g', m: [330, 22.6, 3, 25.2] },
  requeijao:  { nome: 'Requeijão light', sec: 'Ovos e laticínios', un: 'g', m: [185, 11, 3.5, 14] },

  leite:      { nome: 'Leite integral', sec: 'Ovos e laticínios', un: 'ml', m: [61, 2.9, 4.3, 3.3] },

  whey:       { nome: 'Whey protein', sec: 'Suplementos', un: 'g', m: [400, 80, 10, 5] },
  // hipercalórico pela média dos rótulos (3 scoops = 150 g); troque pelo rótulo do seu quando cadastrar
  hiper:      { nome: 'Hipercalórico', sec: 'Suplementos', un: 'g', m: [380, 10, 80, 2] },
  creatina:   { nome: 'Creatina', sec: 'Suplementos', un: 'g', m: [0, 0, 0, 0] },

  banana:     { nome: 'Banana nanica', sec: 'Frutas', un: 'un', gUn: 60, m: [92, 1.4, 23.8, 0.1] },
  mamao:      { nome: 'Mamão formosa', sec: 'Frutas', un: 'g', m: [45, 0.8, 11.6, 0.1], f: 1.4 },
  melao:      { nome: 'Melão', sec: 'Frutas', un: 'g', m: [29, 0.7, 7.5, 0], f: 1.5 },
  melancia:   { nome: 'Melancia', sec: 'Frutas', un: 'g', m: [33, 0.9, 8.1, 0], f: 1.6 },
  abacaxi:    { nome: 'Abacaxi', sec: 'Frutas', un: 'g', m: [48, 0.9, 12.3, 0.1], f: 1.7 },
  ameixa:     { nome: 'Ameixa', sec: 'Frutas', un: 'un', gUn: 35, m: [53, 0.8, 13.9, 0] },
  laranja:    { nome: 'Laranja', sec: 'Frutas', un: 'un', gUn: 150, m: [37, 1, 8.9, 0.1] },
  maca:       { nome: 'Maçã', sec: 'Frutas', un: 'un', gUn: 130, m: [56, 0.3, 15.2, 0] },
  pera:       { nome: 'Pêra', sec: 'Frutas', un: 'un', gUn: 150, m: [53, 0.6, 14, 0.1] },
  mexerica:   { nome: 'Mexerica', sec: 'Frutas', un: 'un', gUn: 120, m: [38, 0.8, 9.6, 0.1] },
  abacate:    { nome: 'Abacate', sec: 'Frutas', un: 'g', m: [96, 1.2, 6, 8.4], f: 1.4 },

  // à vontade: av = quantidade estimada por refeição (você corrige pesando)
  folhas:     { nome: 'Folhas (alface, rúcula…)', sec: 'Hortifruti', un: 'g', m: [11, 1.3, 1.7, 0.2], av: 40 },
  tomate:     { nome: 'Tomate', sec: 'Hortifruti', un: 'g', m: [15, 1.1, 3.1, 0.2], av: 60 },
  cenoura:    { nome: 'Cenoura', sec: 'Hortifruti', un: 'g', m: [30, 0.8, 6.7, 0.2], av: 60 },
  chuchu:     { nome: 'Chuchu', sec: 'Hortifruti', un: 'g', m: [19, 0.4, 4.8, 0], av: 60 },
  brocolis:   { nome: 'Brócolis', sec: 'Hortifruti', un: 'g', m: [25, 2.1, 4.4, 0.5], av: 80 },
  couve_flor: { nome: 'Couve-flor', sec: 'Hortifruti', un: 'g', m: [19, 1.2, 3.9, 0.3], av: 80 },
  abobrinha:  { nome: 'Abobrinha', sec: 'Hortifruti', un: 'g', m: [15, 1.1, 3, 0.2], av: 80 },
  beterraba:  { nome: 'Beterraba', sec: 'Hortifruti', un: 'g', m: [32, 1.3, 7.2, 0.1], av: 60 },
  batata_doce:{ nome: 'Batata doce', sec: 'Hortifruti', un: 'g', m: [77, 0.6, 18.4, 0.1] },
  batata:     { nome: 'Batata inglesa', sec: 'Hortifruti', un: 'g', m: [52, 1.2, 11.9, 0] },
  mandioca:   { nome: 'Mandioca', sec: 'Hortifruti', un: 'g', m: [125, 0.6, 30.1, 0.3], f: 1.1 },
};

// itens com escolha: a opção diz o grupo, você escolhe qual alimento (q do item vale para todos;
// x multiplica a quantidade de cada opção: 2 Rap10 = 4 fatias de pão de forma = 2 pães)
const ESCOLHAS = {
  carne: { nome: 'Carne', ops: ['frango', 'patinho', 'alcatra', 'coxao', 'mignon', 'tilapia', 'figado'] },
  moida: { nome: 'Carne moída', ops: ['patinho', 'coxao', 'acem'] },
  pao:   { nome: 'Pão', ops: [{ a: 'pao_frances', q: 1 }, { a: 'pao_forma', q: 2 }] },
  rap:   { nome: 'Rap10 ou pão', ops: [{ a: 'rap10', q: 1 }, { a: 'pao_forma', q: 2 }, { a: 'pao_frances', q: 1 }] },
  fruta: { nome: 'Fruta', ops: [{ a: 'maca', q: 1 }, { a: 'pera', q: 1 }, { a: 'laranja', q: 1 }, { a: 'mexerica', q: 1 }, { a: 'ameixa', q: 3 },
    { a: 'melancia', q: 100 }, { a: 'melao', q: 100 }, { a: 'mamao', q: 100 }, { a: 'abacaxi', q: 100 }] },
};

const av = a => ({ a, av: true });
// plano de 14/12/2026 (3ª consulta), com a divisão de 23/12 para chegar leve no vôlei (19h/20h):
// a vitamina do pré-treino foi dividida em 10h (hipercalórico + whey), 16h (maçã + pasta) e 17h (leite + abacate + creatina)
const REFEICOES = [
  { id: 'cafe', nome: 'Café da manhã', hora: '08:30', ops: [
    { nome: 'Pão com ovos mexidos', itens: [{ esc: 'pao' }, { a: 'ovo', q: 3 }, { a: 'cafe', q: 200 }] },
    { nome: 'Crepioca com mussarela', itens: [{ a: 'tapioca', q: 15 }, { a: 'ovo', q: 2 }, { a: 'mussarela', q: 20 }, { esc: 'fruta' }, { a: 'cafe', q: 200 }] },
    { nome: 'Rap10 com frango desfiado', itens: [{ esc: 'rap' }, { a: 'frango', q: 80 }, { esc: 'fruta' }, { a: 'cafe', q: 200 }] },
    { nome: 'Panqueca de aveia e banana com whey', itens: [{ a: 'banana', q: 1 }, { a: 'aveia', q: 15 }, { a: 'ovo', q: 2 }, { a: 'whey', q: 15 }, { esc: 'fruta' }, { a: 'cafe', q: 200 }] },
  ] },
  { id: 'colacao', nome: 'Lanche do trabalho', hora: '10:00', ops: [
    { nome: 'Hipercalórico com whey (em 450 a 500 ml de água)', itens: [{ a: 'hiper', q: 150 }, { a: 'whey', q: 30 }] },
  ] },
  { id: 'almoco', nome: 'Almoço', hora: '13:00', ops: [
    { nome: 'Arroz, feijão e carne', itens: [av('folhas'), av('tomate'), av('cenoura'), av('chuchu'), { a: 'arroz', q: 200 }, { a: 'feijao', q: 100 }, { esc: 'carne', q: 200 }] },
    { nome: 'Batata doce e carne', itens: [av('folhas'), av('tomate'), av('brocolis'), av('couve_flor'), { a: 'batata_doce', q: 200 }, { esc: 'carne', q: 200 }] },
    { nome: 'Macarrão com carne moída', itens: [av('folhas'), av('tomate'), av('abobrinha'), { a: 'macarrao', q: 200 }, { esc: 'moida', q: 200 }] },
    { nome: 'Mandioca e carne', itens: [av('folhas'), av('tomate'), av('beterraba'), { a: 'mandioca', q: 200 }, { esc: 'carne', q: 200 }] },
  ] },
  { id: 'sobremesa', nome: 'Sobremesa', hora: 'depois do almoço', ops: [
    { nome: 'Fruta', itens: [{ esc: 'fruta' }] },
  ] },
  { id: 'lanche', nome: 'Lanche da tarde', hora: '16:00', ops: [
    { nome: 'Maçã com pasta de amendoim', itens: [{ a: 'maca', q: 1 }, { a: 'amendoim', q: 30 }] },
  ] },
  { id: 'pre', nome: 'Pré-treino', hora: '17:00', ops: [
    { nome: 'Leite com abacate e creatina', itens: [{ a: 'leite', q: 250 }, { a: 'abacate', q: 80 }, { a: 'creatina', q: 5 }] },
    { nome: 'Mais leve: metade do abacate', itens: [{ a: 'leite', q: 250 }, { a: 'abacate', q: 40 }, { a: 'creatina', q: 5 }] },
    { nome: 'Mais leve: banana no lugar do abacate', itens: [{ a: 'leite', q: 250 }, { a: 'banana', q: 1 }, { a: 'creatina', q: 5 }] },
  ] },
  { id: 'jantar', nome: 'Jantar', hora: 'depois do vôlei', ops: [
    { nome: 'Sanduíche de Rap10', itens: [{ esc: 'rap', x: 2 }, { esc: 'carne', q: 200 }, av('folhas'), av('tomate')] },
    { nome: 'Mandioca e carne', itens: [av('folhas'), av('tomate'), { a: 'mandioca', q: 200 }, { esc: 'carne', q: 200 }] },
    { nome: 'Macarrão com carne moída', itens: [av('folhas'), av('tomate'), { a: 'macarrao', q: 200 }, { esc: 'moida', q: 200 }] },
    { nome: 'Arroz, feijão e carne', itens: [av('folhas'), av('tomate'), { a: 'arroz', q: 200 }, { a: 'feijao', q: 100 }, { esc: 'carne', q: 200 }] },
  ] },
];

// cardápio salvo no plano anterior: opção antiga → opção nova mais parecida
const PLANO_VER = 3;
// plano 2: café [pão, Rap10, cuscuz, crepioca], almoço [arroz, macarrão, batata doce, mandioca], jantar igual (batata e milho → macarrão)
const MIGRA_PLANO = { cafe: [0, 2, 2, 1], almoco: [0, 2, 1, 3] };
