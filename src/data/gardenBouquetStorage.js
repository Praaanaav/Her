import {
  GARDEN_FLOWERS,
  GARDEN_RIBBONS,
  GARDEN_WRAPPINGS,
  MAX_FLOWER_QUANTITY,
} from './gardenFlowers';

const STORAGE_KEY = 'birthday-garden-bouquet-v1';
const flowerIds = new Set(GARDEN_FLOWERS.map(({ id }) => id));
const wrappingIds = new Set(GARDEN_WRAPPINGS.map(({ id }) => id));
const ribbonIds = new Set(GARDEN_RIBBONS.map(({ id }) => id));

function isValidBouquet(value) {
  if (
    !value ||
    value.version !== 1 ||
    !Array.isArray(value.items) ||
    value.items.length === 0 ||
    !value.arrangement ||
    value.arrangement.style !== 'balanced-fan' ||
    !Array.isArray(value.arrangement.stems)
  ) {
    return false;
  }

  const validItems = value.items.every((item) => (
    item &&
    flowerIds.has(item.flowerId) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    item.quantity <= MAX_FLOWER_QUANTITY
  ));
  if (!validItems || new Set(value.items.map((item) => item.flowerId)).size !== value.items.length) {
    return false;
  }

  const expectedStemCount = value.items.reduce((total, item) => total + item.quantity, 0);
  const validStems = value.arrangement.stems.length === expectedStemCount &&
    value.arrangement.stems.every((stem) => (
      stem &&
      flowerIds.has(stem.flowerId) &&
      Number.isFinite(stem.x) &&
      Number.isFinite(stem.y) &&
      Number.isFinite(stem.rotation) &&
      Number.isFinite(stem.scale)
    ));

  return validStems &&
    wrappingIds.has(value.arrangement.wrappingStyle) &&
    ribbonIds.has(value.arrangement.ribbonStyle);
}

export function readGardenBouquet() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { bouquet: null, error: '' };

    const bouquet = JSON.parse(stored);
    if (!isValidBouquet(bouquet)) {
      console.warn('Saved garden bouquet data is invalid.');
      return {
        bouquet: null,
        error: 'Your saved garden could not be read. You can create a new bouquet here.',
      };
    }

    return { bouquet, error: '' };
  } catch (error) {
    console.error('Could not load the saved garden bouquet.', error);
    return {
      bouquet: null,
      error: 'Your saved garden could not be loaded in this browser.',
    };
  }
}

export function writeGardenBouquet(bouquet) {
  if (!isValidBouquet(bouquet)) {
    return { ok: false, error: 'This bouquet could not be saved because its data is incomplete.' };
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bouquet));
    return { ok: true, error: '' };
  } catch (error) {
    console.error('Could not save the garden bouquet.', error);
    return {
      ok: false,
      error: 'Your bouquet could not be saved. Check your browser storage settings and try again.',
    };
  }
}
