// Del 0: Repetition. Kaféets beställningar
//
// Morgonens beställningar ligger i en array. Kassan vill veta vad varje beställning kostar,
// och vilka beställningar som har en anteckning till köket.

// 1. Typerna
// TODO: skriv type Product med name och price.
// TODO: skriv interface Order med id (readonly), customer, product (en Product), quantity
//       och en valfri note.

// 2. Datan
// TODO: sätt typen Product på latte och bun, och Order[] på orders. Hittar TypeScript något fel?
export const latte = { name: 'Caffe latte', price: 49 };
export const bun = { name: 'Kanelbulle', price: 35 };

export const orders = [
  { id: 1, customer: 'Ada', product: latte, quantity: 1 },
  { id: 2, customer: 'Grace', product: bun, quantity: 3, note: 'Värm dem' },
  { id: 3, customer: 'Linus', product: latte, quantity: '2', note: 'Havremjölk' },
];

// 3. Vad kostar en beställning?
// TODO: skriv orderTotal(order: Order): number.

// 4. Vilka beställningar ska köket läsa?
// TODO: skriv ordersWithNote(orders: Order[]): Order[] med filter.

// TODO: skriv ut vad varje beställning kostar, och beställningarna till köket.

// Extra: räkna ut dagens försäljning med reduce och orderTotal.
