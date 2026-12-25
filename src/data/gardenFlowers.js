export const MAX_FLOWER_QUANTITY = 6;

export const GARDEN_FLOWERS = [
  {
    id: 'tulip',
    name: 'Tulips',
    meaning: 'A little happiness and warmth.',
    petal: '#d98791',
    petalLight: '#f0b5b1',
    center: '#bd6b73',
  },
  {
    id: 'sunflower',
    name: 'Sunflowers',
    meaning: 'Sunshine and positivity.',
    petal: '#e5b75e',
    petalLight: '#f3d48b',
    center: '#7d563c',
  },
  {
    id: 'daisy',
    name: 'Daisies',
    meaning: 'Innocence and cheerful moments.',
    petal: '#f4eee0',
    petalLight: '#fffaf0',
    center: '#d7ad59',
  },
  {
    id: 'rose',
    name: 'Roses',
    meaning: 'Appreciation and kindness.',
    petal: '#bd6876',
    petalLight: '#dfa0a2',
    center: '#8f4958',
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossoms',
    meaning: 'Beautiful moments that pass too quickly.',
    petal: '#e8aab1',
    petalLight: '#f6d4d1',
    center: '#c9848e',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    meaning: 'Peace, calm, and comfort.',
    petal: '#9a85ae',
    petalLight: '#c0adcf',
    center: '#786388',
  },
];

export const GARDEN_WRAPPINGS = [
  { id: 'ivory', name: 'Ivory paper', color: '#eee1c8' },
  { id: 'blush', name: 'Blush paper', color: '#e8c5bd' },
  { id: 'sage', name: 'Sage paper', color: '#b8c0a3' },
];

export const GARDEN_RIBBONS = [
  { id: 'sage', name: 'Sage ribbon', color: '#829078' },
  { id: 'rose', name: 'Rose ribbon', color: '#bd7b80' },
  { id: 'gold', name: 'Antique gold ribbon', color: '#b59457' },
];

export function createGardenBouquet(selection, wrappingStyle, ribbonStyle) {
  const items = GARDEN_FLOWERS
    .filter(({ id }) => selection[id] > 0)
    .map(({ id }) => ({ flowerId: id, quantity: selection[id] }));
  const totalFlowers = items.reduce((total, item) => total + item.quantity, 0);
  let stemIndex = 0;
  const stems = items.flatMap(({ flowerId, quantity }) => (
    Array.from({ length: quantity }, () => {
      const position = totalFlowers === 1 ? 0.5 : stemIndex / (totalFlowers - 1);
      const fan = position - 0.5;
      const stem = {
        flowerId,
        x: 50 + fan * 64,
        y: 7 + Math.abs(fan) * 10,
        rotation: fan * 34 + ((stemIndex % 3) - 1) * 2,
        scale: 0.78 + (stemIndex % 3) * 0.07,
      };
      stemIndex += 1;
      return stem;
    })
  ));

  return {
    version: 1,
    createdAt: new Date().toISOString(),
    items,
    arrangement: {
      style: 'balanced-fan',
      wrappingStyle,
      ribbonStyle,
      visuals: {
        flowerScale: 'varied',
        palette: 'warm-botanical',
      },
      stems,
    },
  };
}
