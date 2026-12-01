// Del 0: Repetition. Kaféets beställningar
//
// Morgonens beställningar ligger i en array. Kassan vill veta vad varje beställning kostar,
// vad dagen har dragit in och vilka beställningar som har en anteckning till köket.

// 1. Typerna
// TODO: skriv type Product med id (readonly), name, price och category.
// TODO: skriv interface OrderLine med productId och quantity.
// TODO: skriv interface Order med id (readonly), customer, time, lines och en valfri note.

// 2. Datan
// TODO: sätt typen Product[] på menu och Order[] på orders. Hittar TypeScript något fel i datan?
export const menu = [
  { id: 'kaffe', name: 'Bryggkaffe', price: 32, category: 'dryck' },
  { id: 'latte', name: 'Caffe latte', price: 49, category: 'dryck' },
  { id: 'bulle', name: 'Kanelbulle', price: 35, category: 'bröd' },
  { id: 'macka', name: 'Ostmacka', price: 59, category: 'mat' },
];

export const orders = [
  { id: 1, customer: 'Ada', time: '08:05', lines: [{ productId: 'kaffe', quantity: 1 }] },
  {
    id: 2,
    customer: 'Grace',
    time: '08:20',
    lines: [
      { productId: 'latte', quantity: 2 },
      { productId: 'bulle', quantity: 2 },
    ],
    note: 'Havremjölk i båda',
  },
  {
    id: 3,
    customer: 'Linus',
    time: '08:42',
    lines: [{ productId: 'macka', quantity: '1' }],
    note: 'Glutenfritt bröd',
  },
];

// 3. Hitta en produkt
// TODO: skriv findProduct(id: string) med menu.find. Hovra: vilken returtyp får den, och varför?

// 4. Vad kostar en rad och en hel beställning?
// TODO: skriv lineTotal(line: OrderLine): number. Vad säger TypeScript om product.price?
// TODO: skriv orderTotal(order: Order): number med reduce.

// 5. En rad till kvittot
// TODO: skriv formatOrder(order: Order): string, till exempel "#2 08:20 Grace: 168 kr (Havremjölk i båda)".
//       Anteckningen visas bara om den finns.

// 6. Dagens siffror
// TODO: skriv revenue(orders: Order[]): number, dagens försäljning.
// TODO: skriv ordersForKitchen(orders: Order[]): Order[], de beställningar som har en anteckning.

// 7. En ny beställning
// TODO: skriv createOrder(customer, lines, note?) som returnerar en Order, och lägg till en beställning.
//       Prova att skriva amount i stället för quantity. Vad händer?

// TODO: skriv ut kvittona, dagens försäljning och beställningarna till köket i konsolen.

// Fundera: category är en string. Vad händer om någon skriver 'dryk'? Det löser vi i del 1.
