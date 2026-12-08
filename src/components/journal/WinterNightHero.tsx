/**
 * Original artwork used as the banner behind every post in a seasonal series,
 * so the series reads as one set instead of repeating each day's photo.
 *
 * A still winter night: snow light on the hills, a low moon, pines, and a
 * slow drift of snow. Drawn as vector so it stays crisp at any size and
 * costs a few kilobytes instead of a photograph.
 *
 * Everything random-looking here comes from a seeded generator, so the server
 * and the browser draw exactly the same sky.
 */

function makeRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const VIEW_W = 1600;
const VIEW_H = 600;

const stars = (() => {
  const random = makeRandom(20261225);
  return Array.from({ length: 150 }, () => {
    const y = random() * 380;
    return {
      x: random() * VIEW_W,
      y,
      // Stars thin out toward the horizon, as they do under haze.
      r: 0.6 + random() * 1.5,
      o: (0.25 + random() * 0.75) * (1 - y / 620),
    };
  });
})();

const brightStars = (() => {
  const random = makeRandom(70012);
  return Array.from({ length: 9 }, () => ({
    x: 80 + random() * (VIEW_W - 160),
    y: 40 + random() * 260,
    r: 1.6 + random() * 1.1,
  }));
})();

const snowfall = (() => {
  const random = makeRandom(31415);
  return Array.from({ length: 90 }, () => ({
    x: random() * VIEW_W,
    y: random() * VIEW_H,
    r: 1 + random() * 2.4,
    o: 0.2 + random() * 0.55,
  }));
})();

/** One fir, built from stacked boughs so the edges stay soft. */
function Fir({
  x,
  y,
  h,
  fill,
  opacity = 1,
}: {
  x: number;
  y: number;
  h: number;
  fill: string;
  opacity?: number;
}) {
  const w = h * 0.46;
  const tiers = 5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect x={-h * 0.022} y={-h * 0.06} width={h * 0.044} height={h * 0.08} fill={fill} />
      {Array.from({ length: tiers }, (_, i) => {
        const t = i / (tiers - 1);
        const tierY = -h * (0.05 + t * 0.78);
        const tierW = (w / 2) * (1 - t * 0.78);
        const tierH = h * 0.26 * (1 - t * 0.3);
        return (
          <path
            key={i}
            d={`M 0 ${tierY - tierH}
                C ${tierW * 0.3} ${tierY - tierH * 0.35}, ${tierW * 0.72} ${tierY - tierH * 0.1}, ${tierW} ${tierY}
                L ${tierW * 0.34} ${tierY}
                L 0 ${tierY + tierH * 0.06}
                L ${-tierW * 0.34} ${tierY}
                L ${-tierW} ${tierY}
                C ${-tierW * 0.72} ${tierY - tierH * 0.1}, ${-tierW * 0.3} ${tierY - tierH * 0.35}, 0 ${tierY - tierH} Z`}
            fill={fill}
          />
        );
      })}
    </g>
  );
}

export default function WinterNightHero({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="A quiet winter night: snowy hills, fir trees and a starry sky"
    >
      <defs>
        <linearGradient id="wn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060D1C" />
          <stop offset="34%" stopColor="#0E2039" />
          <stop offset="62%" stopColor="#1C3A55" />
          <stop offset="84%" stopColor="#355E72" />
          <stop offset="100%" stopColor="#5C8392" />
        </linearGradient>

        <radialGradient id="wn-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F6F1E2" stopOpacity="0.55" />
          <stop offset="38%" stopColor="#D8E4E8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#B8D0DA" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="wn-horizon" cx="50%" cy="100%" r="62%">
          <stop offset="0%" stopColor="#9FC2CC" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#5C8392" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#1C3A55" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="wn-ridge-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A6276" />
          <stop offset="100%" stopColor="#27485E" />
        </linearGradient>

        <linearGradient id="wn-ridge-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FB2BE" />
          <stop offset="100%" stopColor="#4A7286" />
        </linearGradient>

        <linearGradient id="wn-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6EEF3" />
          <stop offset="55%" stopColor="#C2D4DF" />
          <stop offset="100%" stopColor="#8EA9BA" />
        </linearGradient>

        <radialGradient id="wn-vignette" cx="50%" cy="42%" r="78%">
          <stop offset="55%" stopColor="#060D1C" stopOpacity="0" />
          <stop offset="100%" stopColor="#060D1C" stopOpacity="0.5" />
        </radialGradient>

        <filter id="wn-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="wn-haze" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      {/* Sky */}
      <rect width={VIEW_W} height={VIEW_H} fill="url(#wn-sky)" />
      <rect width={VIEW_W} height={VIEW_H} fill="url(#wn-horizon)" />

      {/* Stars */}
      <g fill="#F4F8FB">
        {stars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} opacity={star.o} />
        ))}
      </g>
      <g fill="#FFFDF6" filter="url(#wn-haze)" opacity="0.9">
        {brightStars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r * 2.2} opacity="0.5" />
        ))}
      </g>
      <g fill="#FFFDF6">
        {brightStars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} />
        ))}
      </g>

      {/* Moon. Kept near the middle so it survives the crop on a phone. */}
      <circle cx={1016} cy={132} r={150} fill="url(#wn-moon-glow)" />
      <circle cx={1016} cy={132} r={41} fill="#F7F3E6" opacity="0.28" filter="url(#wn-soft)" />
      <circle cx={1016} cy={132} r={33} fill="#FBF7EC" />
      <circle cx={1031} cy={122} r={7} fill="#EDE6D4" opacity="0.5" />
      <circle cx={1005} cy={144} r={4.5} fill="#EDE6D4" opacity="0.4" />

      {/* Far ridge */}
      <path
        d="M0 408 C 150 372, 268 392, 392 366 C 520 338, 628 374, 762 356 C 900 336, 1012 366, 1150 344 C 1288 322, 1420 356, 1600 330 L1600 600 L0 600 Z"
        fill="url(#wn-ridge-far)"
        opacity="0.75"
      />

      {/* Distant treeline on the far ridge */}
      <g>
        {Array.from({ length: 46 }, (_, i) => {
          const random = makeRandom(900 + i * 37);
          const x = 10 + i * 35 + random() * 18;
          const base = 404 - Math.sin(i * 0.36) * 22 - random() * 10;
          return (
            <Fir
              key={i}
              x={x}
              y={base}
              h={26 + random() * 22}
              fill="#21435A"
              opacity={0.55}
            />
          );
        })}
      </g>

      {/* Mid ridge */}
      <path
        d="M0 452 C 190 420, 330 452, 486 436 C 646 418, 780 450, 940 438 C 1110 424, 1250 452, 1600 424 L1600 600 L0 600 Z"
        fill="url(#wn-ridge-mid)"
        opacity="0.5"
      />

      {/* Snowfield */}
      <path
        d="M0 506 C 210 474, 372 500, 560 488 C 760 474, 900 502, 1086 492 C 1286 482, 1430 504, 1600 486 L1600 600 L0 600 Z"
        fill="url(#wn-snow)"
        opacity="0.92"
      />
      {/* Drifts catching the moonlight */}
      <path
        d="M0 506 C 210 474, 372 500, 560 488 C 760 474, 900 502, 1086 492 C 1286 482, 1430 504, 1600 486 L1600 500 C 1430 518, 1286 496, 1086 506 C 900 516, 760 488, 560 502 C 372 514, 210 488, 0 520 Z"
        fill="#FFFFFF"
        opacity="0.42"
      />

      {/* Fir stand, nearer and darker */}
      <g>
        <Fir x={118} y={516} h={150} fill="#0C2033" />
        <Fir x={196} y={524} h={104} fill="#0C2033" />
        <Fir x={262} y={514} h={74} fill="#102739" />
        <Fir x={1372} y={520} h={138} fill="#0C2033" />
        <Fir x={1462} y={530} h={96} fill="#0C2033" />
        <Fir x={1304} y={512} h={70} fill="#102739" />
        <Fir x={690} y={500} h={58} fill="#163043" opacity={0.33} />
        <Fir x={742} y={504} h={44} fill="#163043" opacity={0.33} />
      </g>

      {/* Foreground bank */}
      <path
        d="M0 560 C 240 534, 430 566, 660 556 C 900 546, 1080 572, 1320 558 C 1440 551, 1520 560, 1600 552 L1600 600 L0 600 Z"
        fill="#EEF4F8"
        opacity="0.95"
      />

      {/* Snow in the air */}
      <g fill="#FFFFFF">
        {snowfall.map((flake, i) => (
          <circle
            key={i}
            cx={flake.x}
            cy={flake.y}
            r={flake.r}
            opacity={flake.o}
          />
        ))}
      </g>

      <rect width={VIEW_W} height={VIEW_H} fill="url(#wn-vignette)" />
    </svg>
  );
}
