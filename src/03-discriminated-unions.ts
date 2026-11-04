// Del 3: Discriminated unions
//
// Kaféet tar tre betalsätt. Varje sätt har olika data.
// Fältet kind finns i alla tre, med ett eget literal-värde. Det är diskriminanten.

export type Card = { kind: 'card'; last4: string };
export type Swish = { kind: 'swish'; phone: string };
export type Invoice = { kind: 'invoice'; email: string; dueDays: number };

// TODO: skriv type Payment = Card | Swish | Invoice.

// TODO: skriv describePayment(payment: Payment): string med en switch på payment.kind.
//       Hovra över payment i varje case. Vilken typ har den?

// TODO: skriv assertNever och använd den i default:
// const assertNever = (value: never): never => {
//   throw new Error(`Ohanterat fall: ${JSON.stringify(value)}`);
// };

// TODO: lägg till type GiftCard = { kind: 'giftcard'; code: string } i Payment.
//       Var säger TypeScript ifrån nu? Varför är det bra?

export {};
