import moodMagick from './mood-magick.json';
import moonMylk from './moon-mylk.json';
import rr from './rr.json';
import pureCacao from './pure-cacao.json';
import cacaoCleanse from './cacao-cleanse.json';

export const products = {
  'mood-magick': moodMagick,
  'mood magick': moodMagick,
  'moon-mylk': moonMylk,
  'moon mylk': moonMylk,
  'rr': rr,
  'ritual-roots': rr,
  'ritual-roots-blend': rr,
  'ritual-roots-product': rr,
  'cacao-cleanse': cacaoCleanse,
  'cacao-cleanse-2-week-gentle-cleanse': cacaoCleanse,
  'cacao cleanse': cacaoCleanse,
  'pure-cacao': pureCacao,
  'pure cacao': pureCacao
};

export const getProductData = (productId) => {
  if (!productId) return null;
  return products[productId] || products[productId.toLowerCase()] || null;
};

export default products;
