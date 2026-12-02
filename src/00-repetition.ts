// Del 0: Repetition. Kaféets beställningar
//
// Morgonens beställningar ligger i en array. Kassan vill veta vad varje beställning kostar,
// och vilka beställningar som har en anteckning till köket.

// 1. Typerna
// TODO: skriv type Product med name och price.
type Product = {
  name: string;
  price: number;
}

// TODO: skriv interface Order med id (readonly), customer, product (en Product), quantity
//       och en valfri note.

interface Order  {
  readonly id: number;
  customer: string;
  product: Product;
  quantity: number;
  note?: string; 
}

// 2. Datan
// TODO: sätt typen Product på latte och bun, och Order[] på orders. Hittar TypeScript något fel?
export const latte: Product = { name: 'Caffe latte', price: 49 };
export const bun: Product = { name: 'Kanelbulle', price: 35 };

export const orders: Order[] = [
  { id: 1, customer: 'Ada', product: latte, quantity: 1 },
  { id: 2, customer: 'Grace', product: bun, quantity: 3, note: 'Värm dem' },
  { id: 3, customer: 'Linus', product: latte, quantity: "2", note: 'Havremjölk' },
];

// 3. Vad kostar en beställning?
// TODO: skriv orderTotal(order: Order): number.

function orderTotal(order: Order):number {
  return order.product.price * order.quantity;
}

// 4. Vilka beställningar ska köket läsa?
// TODO: skriv ordersWithNote(orders: Order[]): Order[] med filter.
function ordersWithNote(orders: Order[]) {
  return orders.filter((order) => order.note);
}

// TODO: skriv ut vad varje beställning kostar, och beställningarna till köket.
const totalOrders = orders.map((order) =>  `${order.customer}: ${orderTotal(order)} kr`)
console.log("Vad varje beställning kostar", totalOrders);

console.log("Till köket", ordersWithNote(orders));

// Extra: räkna ut dagens försäljning med reduce och orderTotal.
const sumOfOrders = orders.reduce((sum, order) => sum + orderTotal(order), 0)
console.log("Dagens försälning", sumOfOrders)
