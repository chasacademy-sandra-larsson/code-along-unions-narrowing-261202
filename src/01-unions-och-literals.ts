// Del 1: Unions och literal types

// 1. En union: det ena eller det andra
// TODO: skriv type Id = string | number och en funktion showId(id: Id).
//       Anropa den med 'kaffe' och med 42. Prova också med true.
//type Id = string | number;


// 2. Literal types: bara vissa exakta värden
// TODO: skriv type Size = 'small' | 'medium' | 'large'.
//       Skapa const size: Size = 'medium'. Prova 'huge'. Vad föreslår VS Code när du skriver citattecknet?

type Size = 'small' | 'medium' | 'large'
const size: Size = 'small';

// 3. Ett läge i stället för flera booleans
// TODO: jämför de två typerna nedan. Hur många kombinationer tillåter OrderFlags?
//       Vilka av dem är omöjliga i verkligheten?
type OrderFlags = { isPaid: boolean; isShipped: boolean; isCancelled: boolean };
// TODO: skriv type OrderStatus = 'new' | 'paid' | 'shipped' | 'cancelled'.
type OrderStatus = 'new' | 'paid' | 'shipped' | 'cancelled'

const flags: OrderFlags = { isPaid: false, isShipped: true, isCancelled: true };
const status: OrderStatus = "shipped"
console.log('1.', size, flags, status);

export {};
