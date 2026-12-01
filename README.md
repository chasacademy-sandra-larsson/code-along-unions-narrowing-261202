# Unions och narrowing

Code-along i tre delar. Vi börjar med att repetera gårdagen i ett lite större exempel. Sedan låter vi ett värde vara en av flera typer, och lär TypeScript att avgöra vilken.

## Kom igång

```bash
npm install
npm run dev
```

Ha DevTools (F12) öppet med **Console** synlig, och kör `npm run typecheck` ofta. Varje fil i `src/` har numrerade steg och `TODO`. Gör dem i ordning, och **gissa innan du kör**.

Typerna som TODO:erna bygger på är exporterade i startversionen, så att projektet går igenom `npm run check` innan du har använt dem.

## Del 0: Repetition, kaféets beställningar

`src/00-repetition.ts`. Morgonens beställningar i kassan. Skriv typerna med `type` och `interface`, sätt dem på arrayerna och skriv funktionerna som räknar ut kvitton, dagens försäljning och vad köket behöver veta. Allt från i går: arrayer, objekt, valfria egenskaper, `readonly`, parametrar och returtyper.

## Del 1: Unions och literal types

`src/01-unions-och-literals.ts`. `string | number`, exakta värden som `'small' | 'medium' | 'large'`, och varför ett läge är bättre än tre booleans.

## Del 2: Narrowing

`src/02-narrowing.ts`. Smalna av en union med `typeof` och truthiness, och bli av med `null`. Samma kontroll behöver ni i morgon, när `querySelector` kan ge `null`.

## Begrepp

| Begrepp | Betyder |
|---|---|
| Union `A \| B` | Antingen A eller B |
| Literal type | Ett exakt värde som typ: `'small'` |
| Narrowing | En kontroll i koden som smalnar av typen |

## Efter passet

`unknown` och egna type guards, för data från `localStorage` och API:er, tar vi i v50 onsdag (Data utifrån).


- [TypeScript-handboken: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Övningar på codington.io](https://codington.io/typescript)
