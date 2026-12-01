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
  // TODO: prova name.toUpperCase() utan kontroll. Vad säger TypeScript?
  // TODO: returnera `Hej ${name.toUpperCase()}` om name finns, annars 'Hej!'.
  console.log('2. name är', name);
  return 'Hej!';
};

// 3. I morgon: querySelector kan ge null, precis som name ovan.
// TODO: hovra över heading. Vilken typ har den? Lägg till en kontroll så att raden under går igenom.
const heading = document.querySelector('h1');
// console.log('2. rubriken:', heading.textContent.toUpperCase());

console.log('2.', formatAmount(39), formatAmount('gratis'), greet(null), greet('Ada'), heading);

export {};
