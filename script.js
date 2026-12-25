/* =====================================================
   1. YOUR CONTENT: edit sports, products and slides here
   ===================================================== */

// Each sport has a color, used in the slideshow and behind its products.
const SPORTS = {
  Soccer: '#16693f',
  Basketball: '#b04d16',
  Running: '#b3372b',
  Tennis: '#1f5aa6',
  Football: '#1d3461',
  Baseball: '#8a5a2b'
};

// Builds the address of a free photo on unsplash.com. The three optional
// numbers crop it: center across (0 to 1), center down (0 to 1), zoom.
const unsplash = (id, x, y, zoom) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=480&fit=crop&q=70&auto=format` +
  (zoom ? `&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}` : '');

// To add a product, copy an entry and give it a new id.
// photo: the catalog picture. For your own photo, write 'images/my-cleat.jpg'.
// by:    the photographer, listed in the footer.
// art:   the drawing for the slideshow, also shown if the photo cannot load.
const PRODUCTS = [
  { id: 1,  name: 'Firm ground cleats',   kind: 'Cleats',     sport: 'Soccer',     price: 129, art: () => shoe('#f4f4f4', '#ff6a2b', 'stud'),
    photo: unsplash('1545290211-eab92ace93ea'), by: 'Ian Bevis' },
  { id: 2,  name: 'Turf soccer shoes',    kind: 'Shoes',      sport: 'Soccer',     price: 74,  art: () => shoe('#1c8a55', '#ffd23e', 'flat'),
    photo: unsplash('1768696082140-e042cf8223e7', .47, .55, 1.3), by: 'otabek xatipov' },
  { id: 3,  name: 'Match soccer ball',    kind: 'Ball',       sport: 'Soccer',     price: 45,  art: () => soccerBall(),
    photo: unsplash('1575361204480-aadea25e6e68', .48, .56, 2), by: 'Wesley Tingey' },
  { id: 4,  name: 'Goalkeeper gloves',    kind: 'Protection', sport: 'Soccer',     price: 52,  art: () => gloves('#ff6a2b'),
    photo: unsplash('1760177379284-b68471fdd217'), by: 'soonita omar' },
  { id: 5,  name: 'Shin guard and socks', kind: 'Protection', sport: 'Soccer',     price: 24,  art: () => shinGuards('#1c8a55'),
    photo: unsplash('1789925941480-aebc24c038af', .15, .6, 1.8), by: 'engin akyurt' },
  { id: 6,  name: 'Training jersey',      kind: 'Clothing',   sport: 'Soccer',     price: 48,  art: () => jersey('#1c8a55'),
    photo: unsplash('1689624291789-7b402a15915a'), by: 'Jakub Čihák' },
  { id: 7,  name: 'Portable goal',        kind: 'Equipment',  sport: 'Soccer',     price: 89,  art: () => goal(),
    photo: unsplash('1778175164609-da1605875224'), by: 'nika tchokhonelidze' },
  { id: 8,  name: 'High-top court shoes', kind: 'Shoes',      sport: 'Basketball', price: 139, art: () => shoe('#f4f4f4', '#c8321f', 'flat', true),
    photo: unsplash('1631984564919-1f6b2313a71c', .5, .62, 1.25), by: 'Behnam Norouzi' },
  { id: 9,  name: 'Indoor basketball',    kind: 'Ball',       sport: 'Basketball', price: 38,  art: () => basketball(),
    photo: unsplash('1519861531473-9200262188bf'), by: 'TJ Dragotta' },
  { id: 10, name: 'Road running shoes',   kind: 'Shoes',      sport: 'Running',    price: 118, art: () => shoe('#2f6fd0', '#ffd23e', 'run'),
    photo: unsplash('1542291026-7eec264c27ff'), by: 'Ryan Waring' },
  { id: 11, name: 'Lightweight trainers', kind: 'Shoes',      sport: 'Running',    price: 95,  art: () => shoe('#4a4a4a', '#d6ea3c', 'run'),
    photo: unsplash('1491553895911-0055eca6402d', .5, .5, 1.4), by: 'Imani Bahati' },
  { id: 12, name: 'Graphite racket',      kind: 'Equipment',  sport: 'Tennis',     price: 159, art: () => racket('#ff6a2b'),
    photo: unsplash('1622163642998-1ea32b0bbc67'), by: 'Hoi Pham' },
  { id: 13, name: 'Tennis court shoes',   kind: 'Shoes',      sport: 'Tennis',     price: 105, art: () => shoe('#f4f4f4', '#1f5aa6', 'run'),
    photo: unsplash('1738165758746-5bfad0dd55ec'), by: 'Jon Matthews' },
  { id: 14, name: 'Tennis ball',          kind: 'Ball',       sport: 'Tennis',     price: 4,   art: () => tennisBalls(),
    photo: unsplash('1519611103964-90f61a50d3e6'), by: 'Ben Hershey' },
  { id: 15, name: 'Mid-cut cleats',       kind: 'Cleats',     sport: 'Football',   price: 112, art: () => shoe('#2b4a86', '#f4f4f4', 'stud', true),
    photo: unsplash('1612387049565-d8022fe99fe1', .52, .5, 1.35), by: 'Braden Hopkins' },
  { id: 16, name: 'Composite football',   kind: 'Ball',       sport: 'Football',   price: 34,  art: () => football(),
    photo: unsplash('1566579090262-51cde5ebe92e'), by: 'Dave Adamson' },
  { id: 17, name: 'Wooden bat',          kind: 'Equipment',  sport: 'Baseball',   price: 84,  art: () => bat(),
    photo: unsplash('1603538512033-d36db59f3133', .75, .5, 1.5), by: 'Winston Chen' },
  { id: 18, name: 'Leather baseball',     kind: 'Ball',       sport: 'Baseball',   price: 12,  art: () => baseball(),
    photo: unsplash('1554591203-d6433caa8495'), by: 'Chris Briggs' }
];

// Details shown on each product's own screen, matched by product id.
// sizes is optional. Products with sizes ask the shopper to pick one.
const SHOE_SIZES = ['6', '7', '8', '9', '10', '11', '12'];
const DETAILS = {
  1:  { sizes: SHOE_SIZES, about: 'A low-cut soccer cleat for dry, natural grass.', specs: { Surface: 'Firm natural grass', Studs: 'Molded', Closure: 'Laces', Fit: 'Close to the foot' } },
  2:  { sizes: SHOE_SIZES, about: 'Short rubber nubs spread your weight on artificial turf, where long studs can catch.', specs: { Surface: 'Artificial turf', Outsole: 'Rubber nubs', Closure: 'Laces', Cut: 'Low' } },
  3:  { about: 'A classic paneled ball for matches and training.', specs: { Size: '5', 'Suited to': 'Ages 13 and up', Surface: 'Grass or turf', Care: 'Wipe clean, keep inflated' } },
  4:  { sizes: ['7', '8', '9', '10', '11'], about: 'Padded gloves that help you hold on to hard shots.', specs: { Palm: 'Foam', Closure: 'Wrist strap', Care: 'Rinse and air dry', Sold: 'As a pair' } },
  5:  { sizes: ['S', 'M', 'L'], about: 'A hard shell over the shin, with long socks to keep it in place.', specs: { Shell: 'Hard plastic', Socks: 'Knee length', Care: 'Hand wash the guards', Sold: 'As a set' } },
  6:  { sizes: ['S', 'M', 'L', 'XL'], about: 'A light short-sleeved jersey for practice and match days.', specs: { Fabric: 'Polyester', Sleeves: 'Short', Fit: 'Regular', Care: 'Machine wash cold' } },
  7:  { about: 'A goal you can set up for practice and pack away afterwards.', specs: { Frame: 'Metal', Net: 'Included', Use: 'Outdoor', Safety: 'Anchor before every use' } },
  8:  { sizes: SHOE_SIZES, about: 'A high collar and a cushioned sole for quick cuts and landings.', specs: { Surface: 'Indoor court', Cut: 'High', Closure: 'Laces', Outsole: 'Rubber' } },
  9:  { about: 'A pebbled ball that is easy to grip when you dribble and shoot.', specs: { Size: '7', Circumference: '29.5 in', Cover: 'Composite', Surface: 'Best indoors' } },
  10: { sizes: SHOE_SIZES, about: 'A cushioned everyday shoe for running on pavement.', specs: { Surface: 'Road', Upper: 'Knit', Closure: 'Laces', Cut: 'Low' } },
  11: { sizes: SHOE_SIZES, about: 'A light, flexible shoe for shorter runs and gym days.', specs: { Surface: 'Road or gym', Upper: 'Mesh', Closure: 'Laces', Cut: 'Low' } },
  12: { about: 'A strung graphite racket for regular club play.', specs: { Frame: 'Graphite', Strings: 'Included', Length: '27 in', Level: 'Intermediate' } },
  13: { sizes: SHOE_SIZES, about: 'A stable shoe for side-to-side movement on hard courts.', specs: { Surface: 'Hard court', Outsole: 'Rubber', Closure: 'Laces', Cut: 'Low' } },
  14: { about: 'One felt-covered ball for practice or a friendly match.', specs: { Cover: 'Felt', Color: 'Yellow', Surface: 'All courts', Quantity: '1 ball' } },
  15: { sizes: SHOE_SIZES, about: 'A higher collar and molded studs for hard changes of direction.', specs: { Surface: 'Grass or turf', Studs: 'Molded', Cut: 'Mid', Fit: 'Close to the foot' } },
  16: { about: 'A full-size football with raised laces for a steady grip.', specs: { Size: 'Official', Cover: 'Composite', Laces: 'Raised', Surface: 'Grass or turf' } },
  17: { about: 'A solid wooden bat for batting practice and games.', specs: { Material: 'Wood', Length: '33 in', Quantity: '1 bat', Care: 'Keep dry' } },
  18: { about: 'A leather ball with raised red stitching.', specs: { Cover: 'Leather', Circumference: '9 in', Stitching: 'Raised', Quantity: '1 ball' } }
};
const EXPRESS_PRICE = 12;

const SLIDES = [
  { title: 'Cleats for firm ground', text: 'Molded studs grip natural grass, from first touch to final whistle.', product: 1 },
  { title: 'High-tops for the hardwood', text: 'A padded collar supports the ankle when you cut and land.', product: 8 },
  { title: 'Running shoes for road miles', text: 'A thick midsole softens every step on pavement.', product: 10 },
  { title: 'Rackets for control', text: 'A stiff graphite frame keeps your swing steady at the net.', product: 12 },
  { title: 'Footballs with real grip', text: 'Pebbled composite and raised laces for a clean spiral.', product: 16 }
];

/* =====================================================
   2. DRAWINGS: each function returns an SVG picture
   ===================================================== */

let uid = 0;
const svg = body => `<svg class="art" viewBox="0 0 400 260" aria-hidden="true">${body}</svg>`;
const shadow = (rx = 130, y = 238) => `<ellipse cx="200" cy="${y}" rx="${rx}" ry="9" fill="#000" opacity=".2"/>`;

// sole: 'stud' | 'flat' | 'run' | 'spike'
function shoe(color, accent, sole, high = false) {
  const id = 'c' + uid++;
  const front = 'C326 136 274 130 238 104';
  const upper = high
    ? `M80 24C78 76 58 140 62 188H334C356 188 362 172 348 158${front}C216 84 200 52 194 24C160 36 112 36 80 24Z`
    : `M72 76C68 108 58 150 62 188H334C356 188 362 172 348 158${front}C218 90 208 74 200 60C182 78 160 86 138 84C112 82 98 68 86 58C76 58 73 66 72 76Z`;
  const opening = high
    ? 'M80 24C112 36 160 36 194 24C164 12 108 12 80 24Z'
    : 'M86 58C98 68 112 82 138 84C160 86 182 78 200 60C170 50 110 48 86 58Z';
  const tongue = high ? 'M168 30L176 4C188 0 200 4 202 12L200 46Z' : 'M172 72L188 38C198 34 210 38 212 46L212 82Z';
  const spots = [[212, 86], [230, 104], [251, 117], [274, 127]];
  const laces = (high ? [[200, 46], [205, 66], ...spots] : spots)
    .map(([x, y]) => `<path d="M${x} ${y}l-20 17"/>`).join('');
  const studs = (xs, w, h) => xs.map(x => `<path d="M${x} 200h${w}l-${w * .25} ${h}h-${w * .5}z"/>`).join('');
  const soles = {
    stud: `<g fill="#222">${studs([72, 104, 222, 256, 290], 24, 27)}</g>
           <path fill="${accent}" d="M60 184H346C352 194 346 203 332 203H224C204 203 190 197 166 203H74C60 203 58 194 60 184Z"/>`,
    spike: `<g fill="#555">${studs([228, 252, 276, 300], 9, 22)}</g>
            <path fill="#222" d="M60 184H346C352 194 346 203 332 203H224C190 203 180 192 150 194L74 198C60 198 58 192 60 184Z"/>`,
    flat: `<path fill="#fff" stroke="#00000022" d="M56 180H350C358 196 354 210 338 210H70C56 210 52 196 56 180Z"/>
           <path fill="#7a4a24" d="M56 204H350C346 216 342 218 334 218H72C62 218 58 214 56 204Z"/>`,
    run: `<path fill="#fff" stroke="#00000022" d="M50 168C100 184 150 176 200 182C260 188 320 186 356 170C368 188 358 214 330 218H78C48 220 40 190 50 168Z"/>
          <path fill="${accent}" d="M46 200C110 206 280 208 354 200C348 212 340 218 330 218H78C60 218 50 212 46 200Z"/>`
  };
  return svg(`${shadow(150, 230)}
    <path d="${tongue}" fill="${accent}"/>
    <path d="${opening}" fill="#222"/>
    <clipPath id="${id}"><path d="${upper}"/></clipPath>
    <g clip-path="url(#${id})">
      <path d="${upper}" fill="${color}"/>
      <circle cx="62" cy="196" r="78" fill="${accent}"/>
      <circle cx="62" cy="196" r="98" fill="none" stroke="${accent}" stroke-width="7"/>
      <path d="M284 200C282 168 296 146 330 134L372 150V200Z" fill="#000" opacity=".09"/>
      <path d="M40 176C140 164 250 178 370 164V200H40Z" fill="#000" opacity=".12"/>
    </g>
    <g stroke="#222" stroke-width="10" stroke-linecap="round">${laces}</g>
    <g stroke="#fff" stroke-width="6" stroke-linecap="round">${laces}</g>
    ${soles[sole]}`);
}

// Shared shading for round balls
function round(fill, details, r = 104) {
  const id = 'c' + uid++;
  return svg(`${shadow(80, 240)}
    <clipPath id="${id}"><circle cx="200" cy="130" r="${r}"/></clipPath>
    <g clip-path="url(#${id})">
      <circle cx="200" cy="130" r="${r}" fill="${fill}"/>${details}
      <circle cx="176" cy="106" r="150" fill="none" stroke="#000" stroke-width="60" opacity=".13"/>
    </g>`);
}

function soccerBall() {
  const pt = (deg, k) => {
    const a = (deg - 90) * Math.PI / 180;
    return `${(200 + Math.cos(a) * 104 * k).toFixed(1)} ${(130 + Math.sin(a) * 104 * k).toFixed(1)}`;
  };
  const turns = [0, 72, 144, 216, 288];
  const patches = turns.map(d => `<path fill="#1a1a1a" d="M${pt(d, .68)}L${pt(d + 21, .83)}L${pt(d + 17, 1.1)}L${pt(d - 17, 1.1)}L${pt(d - 21, .83)}Z"/>`).join('');
  const seams = turns.map(d => `<path d="M${pt(d, .36)}L${pt(d, .68)}M${pt(d + 21, .83)}L${pt(d + 51, .83)}"/>`).join('');
  return round('#fff', `<g stroke="#1a1a1a" stroke-width="4" stroke-linejoin="round">
    <path fill="#1a1a1a" d="M${turns.map(d => pt(d, .36)).join('L')}Z"/>${patches}${seams}</g>
    <circle cx="200" cy="130" r="102" fill="none" stroke="#1a1a1a" stroke-width="3"/>`);
}

const basketball = () => round('#e0722a', `<g fill="none" stroke="#2a1608" stroke-width="5" transform="rotate(-18 200 130)">
  <path d="M200 20V240M90 130H310M128 40C176 90 176 170 128 220M272 40C224 90 224 170 272 220"/></g>`);

const baseball = () => round('#fbf8f0', `<g fill="none" stroke="#c8321f">
  <path stroke-width="3" d="M132 40C176 90 176 170 132 220M268 40C224 90 224 170 268 220"/>
  <path stroke-width="16" stroke-dasharray="4 11" d="M132 40C176 90 176 170 132 220M268 40C224 90 224 170 268 220"/></g>`);

function tennisBalls() {
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="50" fill="#d6ea3c"/>
    <path d="M${x - 40} ${y - 30}C${x - 6} ${y - 16} ${x - 6} ${y + 16} ${x - 40} ${y + 30}M${x + 40} ${y - 30}C${x + 6} ${y - 16} ${x + 6} ${y + 16} ${x + 40} ${y + 30}" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M${x + 44} ${y - 24}A50 50 0 0 1 ${x - 38} ${y + 32}A64 64 0 0 0 ${x + 44} ${y - 24}Z" fill="#000" opacity=".14"/>`;
  return svg(shadow(120, 236) + ball(200, 94) + ball(146, 184) + ball(254, 184));
}

function football() {
  const id = 'c' + uid++;
  const shape = 'M40 130C90 40 310 40 360 130C310 220 90 220 40 130Z';
  return svg(`${shadow(110, 240)}<g transform="rotate(-16 200 130)">
    <clipPath id="${id}"><path d="${shape}"/></clipPath>
    <g clip-path="url(#${id})">
      <path d="${shape}" fill="#8f4a22"/>
      <path d="M96 40Q78 130 96 220M304 40Q322 130 304 220" fill="none" stroke="#fff" stroke-width="16"/>
      <path d="M30 130C100 190 300 190 370 130V230H30Z" fill="#000" opacity=".18"/>
    </g>
    <path d="M144 104H256M156 92v24M178 92v24M200 92v24M222 92v24M244 92v24" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`);
}

function racket(color) {
  let strings = '';
  for (let i = -90; i <= 90; i += 13) strings += `M${200 + i} 0V200M100 ${90 + i}H300`;
  const id = 'c' + uid++;
  return svg(`<g transform="rotate(48 200 130) translate(0 -22)">
    <clipPath id="${id}"><ellipse cx="200" cy="76" rx="62" ry="78"/></clipPath>
    <path clip-path="url(#${id})" d="${strings}" stroke="#fff" stroke-width="2"/>
    <path d="M154 126C166 160 188 172 194 204M246 126C234 160 212 172 206 204" fill="none" stroke="#222" stroke-width="11"/>
    <ellipse cx="200" cy="76" rx="64" ry="80" fill="none" stroke="#222" stroke-width="12"/>
    <path d="M139 52A64 80 0 0 1 261 52" fill="none" stroke="${color}" stroke-width="12"/>
    <rect x="189" y="196" width="22" height="92" rx="5" fill="${color}"/>
    <path d="M189 216l22-9M189 234l22-9M189 252l22-9M189 270l22-9" stroke="#000" stroke-opacity=".35" stroke-width="3"/></g>`);
}

const bat = () => svg(`${shadow(120, 236)}<g transform="rotate(-32 200 130)">
  <path d="M30 122H170C230 118 270 102 340 102C374 102 374 158 340 158C270 158 230 142 170 138H30Z" fill="#d19a58"/>
  <path d="M30 132H170C230 136 270 146 364 142C358 154 350 158 340 158C270 158 230 142 170 138H30Z" fill="#000" opacity=".15"/>
  <path d="M34 122H130V138H34Z" fill="#222"/><rect x="20" y="114" width="16" height="32" rx="6" fill="#d19a58"/></g>`);

function gloves(color) {
  const one = `<g><rect x="60" y="26" width="24" height="100" rx="12"/><rect x="88" y="12" width="24" height="110" rx="12"/>
    <rect x="116" y="18" width="24" height="106" rx="12"/><rect x="144" y="40" width="22" height="90" rx="11"/>
    <rect x="26" y="98" width="26" height="82" rx="13" transform="rotate(-36 39 139)"/></g>
    <path d="M58 96H168V160C168 186 160 194 150 196H76C64 192 58 180 58 160Z"/>`;
  const glove = `<g fill="${color}">${one}</g>
    <path d="M74 112H152V150C152 170 140 176 113 176C86 176 74 168 74 150Z" fill="#fff" opacity=".85"/>
    <rect x="68" y="190" width="90" height="40" rx="5" fill="#222"/><rect x="68" y="203" width="90" height="10" fill="#fff"/>`;
  return svg(`${shadow(140, 238)}<g transform="translate(20 0)">${glove}</g><g transform="translate(380 0) scale(-1 1)">${glove}</g>`);
}

function shinGuards(color) {
  const guard = `<path d="M20 20C50 4 90 4 120 20C126 90 118 170 98 222C84 234 56 234 42 222C22 170 14 90 20 20Z" fill="#222"/>
    <path d="M30 28C56 16 84 16 110 28C116 90 108 166 90 214C80 222 60 222 50 214C32 166 24 90 30 28Z" fill="${color}"/>
    <path d="M70 19C84 19 98 22 110 28C116 90 108 166 90 214C84 219 77 220 70 220Z" fill="#000" opacity=".15"/>
    <path d="M44 70L70 90L96 70M46 100L70 120L94 100" fill="none" stroke="#fff" stroke-width="9"/>`;
  return svg(`${shadow(120, 240)}<g transform="translate(50 6)">${guard}</g><g transform="translate(210 6)">${guard}</g>`);
}

const jersey = color => svg(`${shadow(90, 246)}
  <path d="M152 18L96 40L48 104L92 134L118 108V238H282V108L308 134L352 104L304 40L248 18C236 48 164 48 152 18Z" fill="${color}"/>
  <path d="M118 108L128 78V238H118ZM282 108L272 78V238H282ZM118 214C180 226 230 222 282 206V238H118Z" fill="#000" opacity=".16"/>
  <path d="M152 18C164 48 236 48 248 18" fill="none" stroke="#fff" stroke-width="9"/>
  <path d="M55 95L99 127M345 95L301 127" stroke="#fff" stroke-width="8"/>
  <text x="200" y="164" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="92" fill="#fff">7</text>`);

function goal() {
  let net = '';
  for (let x = 60; x <= 340; x += 20) net += `M${x} 50L${200 + (x - 200) * .8} 200`;
  for (let y = 66; y < 200; y += 18) net += `M50 ${y}H350`;
  return svg(`<ellipse cx="200" cy="226" rx="170" ry="9" fill="#000" opacity=".2"/>
    <path d="M50 46H350V222L312 200H88L50 222Z" fill="#000" opacity=".12"/>
    <path d="${net}" stroke="#fff" stroke-width="2"/>
    <path d="M50 222L88 200H312L350 222" fill="none" stroke="#999" stroke-width="6"/>
    <path d="M50 226V46H350V226" fill="none" stroke="#222" stroke-width="16" stroke-linejoin="round"/>
    <path d="M50 226V46H350V226" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>`);
}

// Court and field markings behind each slide
const FIELDS = {
  Soccer: '<path d="M760 0V600M1200 90H1010V510H1200M1200 200H1110V400H1200"/><circle cx="760" cy="300" r="150"/>',
  Basketball: '<path d="M1200 190H880V410H1200M1200 40H1090C680 60 680 540 1090 560H1200"/><circle cx="880" cy="300" r="110"/>',
  Running: '<path d="M0 90H760C1060 90 1060 510 760 510H0M0 30H760C1140 30 1140 570 760 570H0M0 150H760C980 150 980 450 760 450H0M0 210H760C900 210 900 390 760 390H0"/>',
  Tennis: '<path d="M420 60H1300M420 540H1300M420 130H1300M420 470H1300M420 60V540M700 130V470M700 300H1300M980 0V600"/>',
  Football: '<path d="M200 0V600M400 0V600M600 0V600M800 0V600M1000 0V600"/><path stroke-dasharray="5 35" stroke-width="26" d="M0 200H1200M0 400H1200"/>',
  Baseball: '<path d="M900 80L1120 300L900 520L680 300Z"/>'
};

/* =====================================================
   3. HOW THE PAGE WORKS
   ===================================================== */
{
  const $ = id => document.getElementById(id);
  const money = n => '$' + n.toLocaleString('en-US');
  const find = id => PRODUCTS.find(p => p.id === id);
  const drawing = p => p.art ? p.art() : '';
  const tile = (p, big) => p.photo
    ? `<div class="tile photo"><img src="${big ? p.photo.replace('w=640&h=480', 'w=1200&h=900') : p.photo}" alt="${p.name}" width="640" height="480" loading="lazy" data-photo="${p.id}"></div>`
    : `<div class="tile" style="--sport:${SPORTS[p.sport]}">${drawing(p)}</div>`;
  const card = p => `<li>
      <a class="card" href="#item-${p.id}">${tile(p)}
        <span class="info"><span><strong>${p.name}</strong><small>${p.sport}, ${p.kind.toLowerCase()}</small></span><b class="price">${money(p.price)}</b></span></a>
      ${(DETAILS[p.id] || {}).sizes
        ? `<a class="add" href="#item-${p.id}" aria-label="Choose size for ${p.name}">Choose size</a>`
        : `<button class="add" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add to bag</button>`}</li>`;
  const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage is off */ } };

  /* ---- Filters and sorting ---- */
  const view = Object.assign({ sport: 'All', sort: 'high', q: '' }, load('wos-view', {}));

  function draw() {
    const q = view.q.trim().toLowerCase();
    const list = PRODUCTS
      .filter(p => view.sport === 'All' || p.sport === view.sport)
      .filter(p => `${p.name} ${p.kind} ${p.sport}`.toLowerCase().includes(q))
      .sort((a, b) => view.sort === 'high' ? b.price - a.price : a.price - b.price);

    $('sports').innerHTML = ['All', ...Object.keys(SPORTS)]
      .map(s => `<button type="button" data-sport="${s}" aria-pressed="${s === view.sport}">${s}</button>`).join('');
    $('grid').innerHTML = list.map(card).join('');
    $('count').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    $('empty').hidden = list.length > 0;
    save('wos-view', view);
  }
  function setSport(sport) { view.sport = sport; draw(); }
  function goToSport(sport) {
    view.q = $('search').value = '';
    setSport(sport);
    if ($('home').hidden) { shopScroll = 0; location.hash = 'shop'; } else $('shop').scrollIntoView();
  }

  // If a photo cannot load, show the drawing in its place
  document.addEventListener('error', e => {
    if (!e.target.dataset) return;
    const p = find(+e.target.dataset.photo);
    if (!p) return;
    const box = e.target.parentElement;
    box.classList.remove('photo');
    box.style.setProperty('--sport', SPORTS[p.sport]);
    box.innerHTML = drawing(p);
  }, true);
  document.addEventListener('load', e => { if (e.target.dataset?.photo) $('creditLine').hidden = false; }, true);
  $('credits').textContent = [...new Set(PRODUCTS.map(p => p.by).filter(Boolean))].join(', ');

  $('search').value = view.q;
  $('sort').value = view.sort;
  $('search').addEventListener('input', e => { view.q = e.target.value; draw(); });
  $('sort').addEventListener('change', e => { view.sort = e.target.value; draw(); });
  $('sports').addEventListener('click', e => {
    const sport = e.target.dataset.sport;
    if (!sport) return;
    setSport(sport);
    $('sports').querySelector('[aria-pressed=true]').focus();
  });
  $('reset').addEventListener('click', () => goToSport('All'));
  $('footLinks').innerHTML = Object.keys(SPORTS).map(s => `<button type="button" data-sport="${s}">${s}</button>`).join('');
  $('footLinks').addEventListener('click', e => e.target.dataset.sport && goToSport(e.target.dataset.sport));

  /* ---- Slideshow ---- */
  const slides = $('slides');
  slides.innerHTML = SLIDES.map((s, i) => {
    const p = find(s.product);
    return `<article class="slide" style="background:${SPORTS[p.sport]}" aria-label="Slide ${i + 1} of ${SLIDES.length}">
      <svg class="field" viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${FIELDS[p.sport]}</svg>
      <div><h2>${s.title}</h2><p>${s.text}</p><button type="button" data-go="${p.sport}">Shop ${p.sport.toLowerCase()}</button></div>
      ${drawing(p)}</article>`;
  }).join('');
  $('dots').innerHTML = SLIDES.map((s, i) => `<button type="button" data-i="${i}" aria-label="Slide ${i + 1}: ${s.title}"></button>`).join('');

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !calm.matches;
  let hovering = false;
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth) || 0;
  const show = i => slides.scrollTo({
    left: ((i + SLIDES.length) % SLIDES.length) * slides.clientWidth,
    behavior: calm.matches ? 'auto' : 'smooth'
  });
  const mark = () => [...$('dots').children].forEach((d, i) => d.setAttribute('aria-current', i === current()));
  const setPlaying = on => { playing = on; $('pause').textContent = on ? 'Pause' : 'Play'; };
  const step = by => { setPlaying(false); show(current() + by); };

  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  $('pause').addEventListener('click', () => setPlaying(!playing));
  $('dots').addEventListener('click', e => { if (e.target.dataset.i) { setPlaying(false); show(+e.target.dataset.i); } });
  slides.addEventListener('scroll', mark, { passive: true });
  slides.addEventListener('touchstart', () => setPlaying(false), { passive: true });
  slides.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
  });
  slides.addEventListener('click', e => e.target.dataset.go && goToSport(e.target.dataset.go));
  slides.addEventListener('mouseenter', () => { hovering = true; });
  slides.addEventListener('mouseleave', () => { hovering = false; });
  setInterval(() => {
    if (playing && !$('home').hidden && !hovering && !document.hidden && !slides.contains(document.activeElement)) show(current() + 1);
  }, 5000);
  setPlaying(playing);

  /* ---- Bag ---- */
  // Each entry is "productId" or "productId|size", with a quantity
  const bag = load('wos-bag', {});
  const sizesOf = p => (DETAILS[p.id] || {}).sizes;
  const bagLines = () => Object.entries(bag).map(([key, n]) => {
    const [id, size = ''] = key.split('|');
    const p = find(+id);
    const known = p && (!size || (sizesOf(p) || []).includes(size));
    return known && n > 0 ? { key, p, size, n, label: size ? `${p.name}, size ${size}` : p.name } : null;
  }).filter(Boolean);
  const subtotal = lines => lines.reduce((sum, x) => sum + x.p.price * x.n, 0);
  const lineList = lines => lines.map(x => `<li><span>${x.label}<small>Quantity ${x.n}</small></span><b>${money(x.p.price * x.n)}</b></li>`).join('');

  function drawBag() {
    const lines = bagLines();
    $('bagCount').textContent = lines.reduce((sum, x) => sum + x.n, 0);
    $('bagItems').innerHTML = lines.map(({ key, p, n, label }) => `<li><div><a href="#item-${p.id}">${label}</a><small>${money(p.price * n)}</small></div>
      <span><button type="button" data-key="${key}" data-by="-1" aria-label="Remove one ${label}">&minus;</button><output>${n}</output>
      <button type="button" data-key="${key}" data-by="1" aria-label="Add one ${label}">+</button></span></li>`).join('');
    $('total').textContent = lines.length ? `Total ${money(subtotal(lines))}` : 'Your bag is empty. Add something from the shop.';
    $('toCheckout').hidden = !lines.length;
    save('wos-bag', bag);
    drawCheckout();
  }
  function change(key, by) {
    bag[key] = (bag[key] || 0) + by;
    if (bag[key] < 1) delete bag[key];
    drawBag();
  }
  function added(button, text) {
    button.textContent = 'Added to bag';
    setTimeout(() => { button.textContent = text; }, 1400);
  }

  $('grid').addEventListener('click', e => {
    const button = e.target.closest('[data-add]');
    if (!button) return;
    change(button.dataset.add, 1);
    added(button, 'Add to bag');
  });
  $('bagItems').addEventListener('click', e => {
    if (e.target.closest('a')) return $('bag').close();
    const { key, by } = e.target.dataset;
    if (!key) return;
    change(key, +by);
    ($('bagItems').querySelector(`[data-key="${key}"][data-by="${by}"]`) || $('bagClose')).focus();
  });
  $('bagOpen').addEventListener('click', () => $('bag').showModal());
  $('bagClose').addEventListener('click', () => $('bag').close());
  $('bag').addEventListener('click', e => { if (e.target === $('bag') && e.offsetX < 0) $('bag').close(); });
  $('toCheckout').addEventListener('click', () => { $('bag').close(); location.hash = 'checkout'; });

  /* ---- Product details screen ---- */
  function drawItem(p) {
    const d = DETAILS[p.id] || {};
    const related = PRODUCTS.filter(x => x.sport === p.sport && x.id !== p.id).slice(0, 4);
    $('viewItem').innerHTML = `<a class="back" href="#shop">Back to shop</a>
      <div class="item">
        ${tile(p, true)}
        <form id="itemForm">
          <p class="kind">${p.sport}, ${p.kind.toLowerCase()}</p>
          <h1 tabindex="-1">${p.name}</h1>
          <p class="price">${money(p.price)}</p>
          ${d.about ? `<p>${d.about}</p>` : ''}
          ${d.sizes ? `<fieldset class="sizes"><legend>Size${p.kind === 'Shoes' || p.kind === 'Cleats' ? ' (US)' : ''}</legend>${d.sizes.map(s =>
            `<label for="size${s}"><input id="size${s}" type="radio" name="size" value="${s}" required><span>${s}</span></label>`).join('')}</fieldset>` : ''}
          <label class="qty" for="itemQty">Quantity
            <select id="itemQty" name="qty">${[1, 2, 3, 4, 5].map(n => `<option>${n}</option>`).join('')}</select></label>
          <button class="main" type="submit">Add to bag</button>
          <a class="second" href="#checkout">Go to checkout</a>
          ${d.specs ? `<h2>Details</h2><dl>${Object.entries(d.specs).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        </form>
      </div>
      ${related.length ? `<h2 class="more">More ${p.sport.toLowerCase()} gear</h2><ul class="grid">${related.map(card).join('')}</ul>` : ''}`;
    $('itemForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(e.target);
      change(f.get('size') ? `${p.id}|${f.get('size')}` : `${p.id}`, +f.get('qty'));
      added(e.target.querySelector('.main'), 'Add to bag');
    });
  }
  $('viewItem').addEventListener('click', e => {
    const button = e.target.closest('[data-add]');
    if (!button) return;
    change(button.dataset.add, 1);
    added(button, 'Add to bag');
  });

  /* ---- Demo checkout: nothing is charged, sent or saved ---- */
  const form = $('checkoutForm');
  function drawCheckout() {
    const lines = bagLines();
    const shipping = form.elements.ship.value === 'express' ? EXPRESS_PRICE : 0;
    $('checkoutEmpty').hidden = lines.length > 0;
    $('checkoutBody').hidden = !lines.length;
    $('sumItems').innerHTML = lineList(lines);
    $('sumTotals').innerHTML = `<div><dt>Subtotal</dt><dd>${money(subtotal(lines))}</dd></div>
      <div><dt>Delivery</dt><dd>${shipping ? money(shipping) : 'Free'}</dd></div>
      <div class="sum"><dt>Demo total</dt><dd>${money(subtotal(lines) + shipping)}</dd></div>`;
  }
  form.addEventListener('change', drawCheckout);
  form.addEventListener('submit', e => {
    e.preventDefault();
    $('doneItems').innerHTML = lineList(bagLines());
    Object.keys(bag).forEach(key => delete bag[key]);
    form.reset();
    drawBag();
    location.hash = 'order-placed';
  });

  /* ---- Screens: the address decides which one shows ---- */
  const screens = ['home', 'viewItem', 'viewCheckout', 'viewDone'];
  let shopScroll = 0; // where the shopper was in the catalog
  addEventListener('scroll', () => { if (!$('home').hidden) shopScroll = scrollY; }, { passive: true });

  function route(first) {
    const hash = location.hash.slice(1);
    const product = find(+(hash.match(/^item-(\d+)$/) || [])[1]);
    let next = 'home';
    if (product) next = 'viewItem';
    if (hash === 'checkout') next = 'viewCheckout';
    if (hash === 'order-placed' && $('doneItems').children.length) next = 'viewDone';

    const wasHome = !$('home').hidden;
    if (next === 'home' && wasHome) return; // the browser scrolls to #shop by itself
    screens.forEach(id => { $(id).hidden = id !== next; });
    if (product) drawItem(product);
    document.title = product ? `${product.name}, World of Sports` : 'World of Sports';

    let top = 0;
    if (next === 'home' && hash !== 'home') {
      top = hash === 'shop' ? Math.max(shopScroll, $('shop').offsetTop - 68) : shopScroll;
      mark();
    }
    scrollTo({ top, behavior: 'instant' });
    if (next !== 'home' && first !== true) $(next).querySelector('h1').focus({ preventScroll: true });
  }
  addEventListener('hashchange', route);

  draw();
  drawBag();
  mark();
  route(true);

  // On claude.ai, keep a half-filled checkout form when the page updates
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ form: Object.fromEntries(new FormData(form)) }));
  hot?.ready?.(data => {
    Object.entries(data?.form || {}).forEach(([k, v]) => { if (form.elements[k]) form.elements[k].value = v; });
    drawCheckout();
  });
}
