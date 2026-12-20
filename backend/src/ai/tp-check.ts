
import {
  normalizePriority,
  parseAiPriority,
  normalizeCategory,
} from './ai.utils.js';

// Pengujian Soal 3
console.log(normalizePriority('high'));
console.log(normalizePriority(' High '));
console.log(normalizePriority('URGENT!!!'));
console.log(normalizePriority(null));
console.log(normalizePriority(5));


const wrap = (content: string) => ({
  choices: [{ message: { content } }],
});

// Pengujian Soal 5
console.log(
  parseAiPriority(
    wrap('{"priority":"high","reason":"Deadline besok."}')
  )
);

console.log(
  parseAiPriority(
    wrap('{"priority":"URGENT","reason":"   Penting   "}')
  )
);

console.log(
  parseAiPriority(
    wrap('{"priority":"low"}')
  )
);


for (const bad of [wrap('Ini bukan JSON'), {}]) {
  try {
    parseAiPriority(bad);
  } catch (e) {
    console.log('ERROR:', (e as Error).message);
  }
}


console.log('--- TEST KATEGORI DESAIN ---');

console.log(normalizeCategory('poster'));
console.log(normalizeCategory(' BRANDING '));
console.log(normalizeCategory('uiux'));
console.log(normalizeCategory('banner'));
console.log(normalizeCategory(null));
console.log(normalizeCategory(123));