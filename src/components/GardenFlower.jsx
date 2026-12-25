export function GardenFlower({ flower, className = '', style }) {
  const petals = flower.id === 'sunflower'
    ? 12
    : flower.id === 'daisy'
      ? 10
      : flower.id === 'cherry-blossom'
        ? 5
        : 0;

  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 100 180"
      role="img"
      aria-label={flower.name}
    >
      <path
        d="M50 166C47 133 56 99 50 54"
        fill="none"
        stroke="#70836a"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M49 128C31 110 20 113 18 123c12 7 22 9 31 5Z" fill="#93a083" />
      <path d="M52 105c17-17 28-14 30-4-10 8-20 11-30 9Z" fill="#829477" />

      {flower.id === 'tulip' && (
        <g>
          <path d="M30 50c2-17 10-25 20-28 10 3 18 11 20 28-4 14-13 22-20 22S34 64 30 50Z" fill={flower.petal} />
          <path d="M50 23c-1 18 0 35 0 48" fill="none" stroke={flower.petalLight} strokeWidth="3" opacity="0.8" />
          <path d="M30 50c7 4 14 4 20 0 6 4 13 4 20 0" fill="none" stroke={flower.petalLight} strokeWidth="2" opacity="0.75" />
        </g>
      )}

      {(flower.id === 'sunflower' || flower.id === 'daisy' || flower.id === 'cherry-blossom') && (
        <g>
          {Array.from({ length: petals }, (_, index) => {
            const rotation = (360 / petals) * index;
            const isDaisy = flower.id === 'daisy';
            const isCherry = flower.id === 'cherry-blossom';
            return (
              <ellipse
                key={index}
                cx="50"
                cy={isCherry ? '35' : '33'}
                rx={isCherry ? '7' : '6'}
                ry={isDaisy ? '13' : '12'}
                transform={`rotate(${rotation} 50 42)`}
                fill={index % 2 === 0 ? flower.petal : flower.petalLight}
                stroke={isDaisy ? '#ded4be' : 'none'}
                strokeWidth="0.8"
              />
            );
          })}
          <circle cx="50" cy="42" r={flower.id === 'sunflower' ? '11' : '7'} fill={flower.center} />
          {flower.id === 'sunflower' && <circle cx="50" cy="42" r="6" fill="#a17a4f" />}
          {flower.id === 'cherry-blossom' && <circle cx="50" cy="42" r="2.5" fill="#e9c879" />}
        </g>
      )}

      {flower.id === 'rose' && (
        <g>
          <path d="M50 17c-13 4-23 15-20 28 2 11 11 18 21 18 12 0 21-9 20-20-1-12-10-22-21-26Z" fill={flower.petal} />
          <path d="M50 25c-8 3-13 9-12 16 1 7 7 11 13 11 7 0 12-6 11-12-1-7-6-12-12-15Z" fill={flower.petalLight} />
          <path d="M50 32c-5 3-6 7-4 10 2 3 7 3 9 0 2-3 0-7-5-10Z" fill={flower.center} />
        </g>
      )}

      {flower.id === 'lavender' && (
        <g fill={flower.petal}>
          <path d="M50 68c-10-12-7-29 1-42 9 14 11 30 3 43Z" />
          <ellipse cx="42" cy="43" rx="5" ry="8" fill={flower.petalLight} transform="rotate(-35 42 43)" />
          <ellipse cx="57" cy="35" rx="5" ry="8" fill={flower.petalLight} transform="rotate(32 57 35)" />
          <ellipse cx="43" cy="58" rx="5" ry="8" transform="rotate(-28 43 58)" />
          <ellipse cx="57" cy="51" rx="5" ry="8" transform="rotate(30 57 51)" />
          <ellipse cx="50" cy="28" rx="5" ry="7" fill={flower.petalLight} />
        </g>
      )}
    </svg>
  );
}
