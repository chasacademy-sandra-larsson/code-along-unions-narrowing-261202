// Del 2: Narrowing
//
// I en union vet TypeScript inte vilken typ värdet har. En kontroll i koden smalnar av typen.

// 1. typeof
const formatAmount = (amount: string | number): string => {
  // TODO: prova amount.toFixed(2) här. Vad säger TypeScript?
  // TODO: lägg till if (typeof amount === 'number') { ... } och hovra över amount inuti och efter.
  if (typeof amount === "number") {
    return `${amount.toFixed(2)}`;
  } 
  return Number(amount).toFixed(2);
};

console.log("1. ", formatAmount("2.222222"));
console.log("1. ", formatAmount(3.1459324243));
//console.log("1. ", formatAmount(true));


// 2. Truthiness och null
const greet = (name: string | null): string => {
  // TODO: prova name.toUpperCase() utan kontroll. Vad säger TypeScript?
  // TODO: returnera `Hej ${name.toUpperCase()}` om name finns, annars 'Hej!'.
  if(name) {
     return `Hej ${name.toUpperCase()}`;
  }
  return "Hej";
}
console.log("2. ", greet("Sandra"));

// 3. I morgon: querySelector kan ge null, precis som name ovan.
// TODO: hovra över heading. Vilken typ har den? Lägg till en kontroll så att raden under går igenom.
const heading = document.querySelector('h1');
if(heading) {
heading.textContent = "Ny heading!!"
}

// console.log('2. rubriken:', heading.textContent.toUpperCase());

//console.log('2.', formatAmount(39), formatAmount('gratis'), greet(null), greet('Ada'), heading);

export {};
