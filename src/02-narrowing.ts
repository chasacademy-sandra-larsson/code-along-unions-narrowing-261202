// Del 2: Narrowing
//
// I en union vet TypeScript inte vilken typ värdet har. En kontroll i koden smalnar av typen.

// 1. typeof
const formatAmount = (amount: string | number): string => {
  // TODO: prova amount.toFixed(2) här. Vad säger TypeScript?
  // TODO: lägg till if (typeof amount === 'number') { ... } och hovra över amount inuti och efter.
  return String(amount);
};

// 2. Truthiness och null
const greet = (name: string | null): string => {
  // TODO: returnera `Hej ${name.toUpperCase()}` om name finns, annars 'Hej!'.
  console.log('2. name är', name);
  return 'Hej!';
};

// 3. in: finns egenskapen?
type Drink = { name: string; temperature: 'hot' | 'cold' };
type Pastry = { name: string; glutenFree: boolean };
const describe = (item: Drink | Pastry): string => {
  // TODO: använd if ('temperature' in item) för att skriva olika text för dryck och bakverk.
  return item.name;
};

// 4. instanceof
const toMessage = (error: unknown): string => {
  // TODO: om error instanceof Error, returnera error.message. Annars 'Okänt fel'.
  console.log('2. fick:', error);
  return 'Okänt fel';
};

console.log(
  '2.',
  formatAmount(39),
  greet(null),
  describe({ name: 'Te', temperature: 'hot' }),
  toMessage(new Error('Oj')),
);

export {};
