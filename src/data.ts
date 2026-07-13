import { Pizza, ExtraTopping, Drink, Quesadilla, PizzaSauce } from './types';

export const PIZZAS: Pizza[] = [
  {
    id: 1,
    number: 1,
    name: 'MARGHERITA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano'],
    prices: { '30': 34, '40': 43, '50': 47 },
    tags: ['WEGE', 'KLASYK']
  },
  {
    id: 2,
    number: 2,
    name: 'FUNGHI',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'pieczarki'],
    prices: { '30': 35, '40': 45, '50': 49 },
    tags: ['WEGE']
  },
  {
    id: 3,
    number: 3,
    name: 'SALAMI',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'salami'],
    prices: { '30': 36, '40': 47, '50': 51 },
    tags: ['MIESNA']
  },
  {
    id: 4,
    number: 4,
    name: 'PEPPERONI',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'salami pepperoni'],
    prices: { '30': 36, '40': 47, '50': 51 },
    tags: ['MIESNA', 'PIKANTNA']
  },
  {
    id: 5,
    number: 5,
    name: 'REGINA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'boczek'],
    prices: { '30': 36, '40': 47, '50': 51 },
    tags: ['MIESNA']
  },
  {
    id: 6,
    number: 6,
    name: 'CAPRICIOSA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'pieczarki'],
    prices: { '30': 37, '40': 49, '50': 53 },
    tags: ['MIESNA']
  },
  {
    id: 7,
    number: 7,
    name: 'RICARDO',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'salami', 'papryka'],
    prices: { '30': 37, '40': 49, '50': 53 },
    tags: ['MIESNA']
  },
  {
    id: 8,
    number: 8,
    name: 'HAWAJSKA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'ananas'],
    prices: { '30': 37, '40': 49, '50': 53 },
    tags: ['MIESNA']
  },
  {
    id: 9,
    number: 9,
    name: 'KEBAB AGLIO',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'kurczak', 'pomidor', 'cebula', 'ogórek kiszony'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 10,
    number: 10,
    name: 'VIOLA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'salami', 'oliwki', 'suszone pomidory'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 11,
    number: 11,
    name: 'PRIMAVERA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'kurczak', 'kukurydza', 'papryka'],
    prices: { '30': 37, '40': 50, '50': 54 },
    tags: ['MIESNA']
  },
  {
    id: 12,
    number: 12,
    name: 'PESCATORE',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'tuńczyk', 'kukurydza', 'cebula'],
    prices: { '30': 37, '40': 50, '50': 54 },
    tags: ['RYBA']
  },
  {
    id: 13,
    number: 13,
    name: 'PICCANTE',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'boczek', 'salami', 'jalapeno', 'chili', 'pieprz'],
    prices: { '30': 38, '40': 52, '50': 56 },
    tags: ['MIESNA', 'PIKANTNA']
  },
  {
    id: 14,
    number: 14,
    name: 'WEGA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'pieczarki', 'papryka', 'kukurydza', 'oliwki'],
    prices: { '30': 37, '40': 50, '50': 54 },
    tags: ['WEGE']
  },
  {
    id: 15,
    number: 15,
    name: 'CAVALIERE',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'salami', 'boczek'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 16,
    number: 16,
    name: 'QUATTRO FORMAGGI',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'feta', 'camembert', 'gorgonzola'],
    prices: { '30': 41, '40': 53, '50': 58 },
    tags: ['WEGE', 'SEROWA']
  },
  {
    id: 17,
    number: 17,
    name: 'PARMA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka parmeńska', 'rukola', 'parmezan', 'oliwa'],
    prices: { '30': 41, '40': 53, '50': 58 },
    tags: ['MIESNA']
  },
  {
    id: 18,
    number: 18,
    name: 'MAJO',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'pieczarki', 'kurczak', 'cebula', 'majonez zapiekany'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 19,
    number: 19,
    name: 'GÓRALSKA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'boczek', 'oscypek', 'cebula', 'ogórek kiszony'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 20,
    number: 20,
    name: 'RUSTICO',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'kiełbasa', 'cebula', 'ogórek kiszony'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA']
  },
  {
    id: 21,
    number: 21,
    name: 'FRUTTI DI MARE',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'mieszanka owoców morza'],
    prices: { '30': 45, '40': 56, '50': 61 },
    tags: ['RYBA']
  },
  {
    id: 22,
    number: 22,
    name: 'MEXICANA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'fasola czerwona', 'kurczak', 'cebula', 'kukurydza', 'chili', 'pieprz'],
    prices: { '30': 38, '40': 51, '50': 55 },
    tags: ['MIESNA', 'PIKANTNA']
  },
  {
    id: 23,
    number: 23,
    name: 'GREEN',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'brokuły', 'szpinak', 'cukinia'],
    prices: { '30': 37, '40': 49, '50': 53 },
    tags: ['WEGE']
  },
  {
    id: 24,
    number: 24,
    name: 'GRANDE',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'szynka', 'salami', 'pieczarki', 'papryka', 'kukurydza', 'jalapeno'],
    prices: { '30': 41, '40': 53, '50': 58 },
    tags: ['MIESNA', 'PIKANTNA']
  },
  {
    id: 25,
    number: 25,
    name: 'KOMPOZYCJA WŁASNA',
    ingredients: ['sos pomidorowy', 'mozzarella Galbani', 'oregano', 'oraz do 6 dowolnych składników'],
    prices: { '30': 45, '40': 56, '50': 62 },
    tags: ['KLASYK']
  }
];

export const EXTRA_TOPPINGS: ExtraTopping[] = [
  // Meat & Cheese
  { id: 't_szynka', name: 'Szynka', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_salami', name: 'Salami', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_boczek', name: 'Boczek', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_kurczak', name: 'Kurczak grillowany', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_kielbasa', name: 'Kiełbasa', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_tunczyk', name: 'Tuńczyk', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_feta', name: 'Ser feta', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_camembert', name: 'Ser camembert', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_gorgonzola', name: 'Ser gorgonzola', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_oscypek', name: 'Oscypek', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  { id: 't_mozzarella', name: 'Dodatkowa mozzarella', type: 'meat_cheese', prices: { '30': 4, '40': 5, '50': 6 } },
  
  // Veg / Dough / Other
  { id: 't_pieczarki', name: 'Pieczarki', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_papryka', name: 'Papryka', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_ananas', name: 'Ananas', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_pomidor', name: 'Świeży pomidor', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_cebula', name: 'Cebula', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_ogorek', name: 'Ogórek kiszony', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_oliwki', name: 'Oliwki czarne', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_suszone_pomidory', name: 'Suszone pomidory', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_kukurydza', name: 'Kukurydza', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_jalapeno', name: 'Papryczki jalapeno', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_chili', name: 'Świeże chili', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_rukola', name: 'Rukola', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_parmezan', name: 'Parmezan', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_fasola', name: 'Fasola czerwona', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_brokuly', name: 'Brokuły', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_szpinak', name: 'Szpinak', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_cukinia', name: 'Cukinia', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } },
  { id: 't_grubsze_ciasto', name: 'Grubsze ciasto', type: 'veg_dough', prices: { '30': 2, '40': 3, '50': 4 } }
];

export const SAUCES: PizzaSauce[] = [
  { name: 'Ketchup Heinz', price: 1 },
  { name: 'Sos czosnkowy', price: 1 },
  { name: 'Sos ostry', price: 1 },
  { name: 'Sos pomidorowy', price: 1 },
  { name: 'Sos barbecue', price: 1 }
];

export const DRINKS: Drink[] = [
  {
    id: 'cola',
    name: 'Coca-Cola',
    sizes: [
      { volume: '0.5 l', price: 5 },
      { volume: '1 l', price: 7 },
      { volume: '2 l', price: 10 }
    ]
  },
  {
    id: 'pepsi',
    name: 'Pepsi',
    sizes: [
      { volume: '0.5 l', price: 5 },
      { volume: '1 l', price: 7 },
      { volume: '2 l', price: 10 }
    ]
  },
  {
    id: 'woda',
    name: 'Woda mineralna (niegazowana / gazowana)',
    sizes: [
      { volume: '0.5 l', price: 2 }
    ]
  }
];

export const QUESADILLAS: Quesadilla[] = [
  {
    id: 1,
    name: 'Quesadilla z Szynką',
    ingredients: ['szynka', 'kukurydza', 'mozzarella', 'sos pomidorowy'],
    price: 35
  },
  {
    id: 2,
    name: 'Quesadilla z Kurczakiem',
    ingredients: ['kurczak', 'pieczarki', 'mozzarella', 'sos pomidorowy'],
    price: 35
  }
];
