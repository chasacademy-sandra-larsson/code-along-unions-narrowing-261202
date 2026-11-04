// Del 5: unknown, any och type guards
//
// Data som kommer utifrån, till exempel från localStorage eller ett API, vet TypeScript ingenting om.

export type CartLine = { productId: string; quantity: number };

// Det här ligger sparat i localStorage. Någon har ändrat i det för hand.
const saved = '[{"productId":"kaffe","quantity":2},{"productId":"bulle","quantity":"tre"}]';

// 1. JSON.parse returnerar any
const lines = JSON.parse(saved);
// TODO: hovra över lines. Skriv lines[1].quantity.toFixed(0). Varnar TypeScript? Kör koden.

// 2. unknown tvingar dig att kontrollera
// TODO: skriv const data: unknown = JSON.parse(saved). Försök läsa data[0]. Vad säger TypeScript?

// 3. En type guard
// TODO: skriv isCartLine(value: unknown): value is CartLine.
//       Kontrollera att value är ett objekt, att det inte är null, och typerna på båda fälten.
//       Tips: typeof, in, och !== null.

// TODO: använd Array.isArray(data) och data.filter(isCartLine).
//       Vilken typ får resultatet? Hur många rader blev kvar?

console.log('5.', lines);

export {};
