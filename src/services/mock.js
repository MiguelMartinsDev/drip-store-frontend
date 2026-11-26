const categories = [
  { id: 1, name: 'Calçados', slug: 'calcados', use_in_menu: true },
  { id: 2, name: 'Esporte', slug: 'esporte', use_in_menu: true },
];
// Ambas as vistas derivam da mesma fotografia. A primeira tem fundo transparente.
function productImages(index) {
  const model = [5, 1, 3, 2, 4][index % 5];
  return [
    { id: index * 2 + 1, content: `/catalog/studio/model-${model}.webp` },
    { id: index * 2 + 2, content: `/catalog/produc-image-${model}.jpeg` },
  ];
}
const products = [
  'Tênis urbano',
  'Tênis de corrida',
  'Tênis casual',
  'Tênis esportivo',
  'Tênis clássico',
  'Tênis de passeio',
  'Tênis de treino',
  'Tênis de quadra',
  'Tênis leve',
  'Tênis de trilha',
  'Tênis de caminhada',
  'Tênis de lona',
  'Tênis retrô',
].map((name, i) => ({
  id: i + 1,
  name,
  slug: `tenis-${i + 1}`,
  enabled: true,
  stock: i + 2,
  description: `${name} da seleção demonstrativa Digital Store. Explore as opções de tamanho e cor para escolher sua combinação.`,
  price: 180 + i * 20,
  price_with_discount: i % 2 === 0 ? 150 + i * 20 : 180 + i * 20,
  category_ids: i % 2 === 0 ? [1] : [1, 2],
  images: productImages(i),
  demoReview: { stars: [4.7, 4.5, 4.8][i % 3], rating: 90 - i * 5 },
  options: [
    {
      id: i * 2 + 1,
      title: 'Tamanho',
      shape: 'square',
      type: 'text',
      radius: 4,
      values: ['39', '40', '41'],
    },
    {
      id: i * 2 + 2,
      title: 'Cor',
      shape: 'circle',
      type: 'color',
      radius: 0,
      values: ['#1F1F1F', '#FFFFFF', '#C92071'],
    },
  ],
}));

function normalize(text) {
  return String(text ?? '')
    .toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
function pageOf(rows, { limit = 12, page = 1 }) {
  if (
    !Number.isSafeInteger(limit) ||
    (limit !== -1 && limit < 1) ||
    !Number.isSafeInteger(page) ||
    page < 1
  ) {
    throw Object.assign(new Error('Paginação inválida.'), { status: 400 });
  }
  const current = limit === -1 ? 1 : page;
  return {
    data: limit === -1 ? rows : rows.slice((current - 1) * limit, current * limit),
    total: rows.length,
    limit,
    page: current,
  };
}
function resource(rows, filter, label) {
  return {
    async search(params = {}) {
      return pageOf(
        rows.filter((row) => filter(row, params)),
        params
      );
    },
    async get(id) {
      if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
        throw Object.assign(new Error('Identificador inválido.'), { status: 400 });
      }
      const row = rows.find((row) => row.id === Number(id));
      if (!row) throw Object.assign(new Error(`${label} não encontrado(a).`), { status: 404 });
      return row;
    },
  };
}
export const mock = {
  products: resource(
    products,
    (p, { match = '', category_ids, 'price-range': range }) => {
      const [min, max] = range ? range.split('-').map(Number) : [0, Infinity];
      return (
        (!category_ids ||
          String(category_ids)
            .split(',')
            .some((id) => p.category_ids.includes(Number(id)))) &&
        p.price >= min &&
        p.price <= max &&
        normalize(`${p.name} ${p.description}`).includes(normalize(match))
      );
    },
    'Produto'
  ),
  categories: resource(
    categories,
    (c, { use_in_menu }) => use_in_menu == null || c.use_in_menu === use_in_menu,
    'Categoria'
  ),
};
