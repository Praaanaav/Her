import { GARDEN_FLOWERS, GARDEN_RIBBONS, GARDEN_WRAPPINGS } from '../data/gardenFlowers';
import { GardenFlower } from './GardenFlower';

const FLOWER_BY_ID = Object.fromEntries(GARDEN_FLOWERS.map((flower) => [flower.id, flower]));
const WRAPPING_BY_ID = Object.fromEntries(GARDEN_WRAPPINGS.map((wrap) => [wrap.id, wrap]));
const RIBBON_BY_ID = Object.fromEntries(GARDEN_RIBBONS.map((ribbon) => [ribbon.id, ribbon]));

export function GardenBouquet({ bouquet, className = '', showTag = false }) {
  if (!bouquet?.arrangement?.stems?.length) return null;

  const wrapping = WRAPPING_BY_ID[bouquet.arrangement.wrappingStyle] || GARDEN_WRAPPINGS[0];
  const ribbon = RIBBON_BY_ID[bouquet.arrangement.ribbonStyle] || GARDEN_RIBBONS[0];

  return (
    <div
      className={`garden-bouquet ${className}`}
      style={{
        '--bouquet-wrap': wrapping.color,
        '--bouquet-ribbon': ribbon.color,
      }}
      role="img"
      aria-label={`Bouquet with ${bouquet.items.map((item) => {
        const flower = FLOWER_BY_ID[item.flowerId];
        return `${item.quantity} ${flower.name.toLowerCase()}`;
      }).join(', ')}`}
    >
      <div className="garden-bouquet__stems" aria-hidden="true">
        {bouquet.arrangement.stems.map((stem, index) => (
          <GardenFlower
            key={`${stem.flowerId}-${index}`}
            flower={FLOWER_BY_ID[stem.flowerId]}
            className="garden-bouquet__flower"
            style={{
              left: `${stem.x}%`,
              top: `${stem.y}%`,
              '--stem-rotation': `${stem.rotation}deg`,
              '--stem-scale': stem.scale,
              '--stem-delay': `${Math.min(index * 24, 500)}ms`,
            }}
          />
        ))}
      </div>
      <div className="garden-bouquet__paper" aria-hidden="true">
        <span className="garden-bouquet__paper-fold" />
        <span className="garden-bouquet__bow" />
      </div>
      {showTag && (
        <div className="garden-bouquet__tag">
          A little garden,<br />chosen by you.
        </div>
      )}
    </div>
  );
}
