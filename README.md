# Unions, narrowing och type guards

Code-along i fem delar. I går gav vi värden en typ. I dag låter vi ett värde vara en av flera typer, och lär TypeScript att avgöra vilken.

## Kom igång

```bash
npm install
npm run dev
```

Ha DevTools (F12) öppet med **Console** synlig, och kör `npm run typecheck` ofta. Varje fil i `src/` har numrerade steg och `TODO`. Gör dem i ordning, och **gissa innan du kör**.

Typerna som TODO:erna bygger på är exporterade i startversionen, så att projektet går igenom `npm run check` innan du har använt dem.

## Del 1: Unions och literal types

`src/01-unions-och-literals.ts`. `string | number`, exakta värden som `'small' | 'medium' | 'large'`, och varför ett läge är bättre än tre booleans.

## Del 2: Narrowing

`src/02-narrowing.ts`. Smalna av en union med `typeof`, truthiness, `in` och `instanceof`.

## Del 3: Discriminated unions

`src/03-discriminated-unions.ts`. Kaféets betalsätt: kort, Swish och faktura. En `switch` på `kind`, och `assertNever` som säger ifrån när ett nytt betalsätt läggs till men inte hanteras.

## Del 4: Intersections

`src/04-intersections.ts`. `&` sätter ihop typer: en produkt som också har id och tidsstämplar.

## Del 5: unknown, any och type guards

`src/05-unknown-och-type-guards.ts`. Data från `localStorage` som någon har ändrat i. `JSON.parse` ger `any`, som släpper igenom felet. `unknown` och en egen type guard fångar det.

## Begrepp

| Begrepp | Betyder |
|---|---|
| Union `A \| B` | Antingen A eller B |
| Literal type | Ett exakt värde som typ: `'card'` |
| Narrowing | En kontroll i koden som smalnar av typen |
| Discriminated union | En union där alla delar har ett gemensamt fält med olika literal-värden |
| `never` | Typen för något som inte kan finnas |
| Intersection `A & B` | Både A och B |
| `unknown` | Vad som helst, men du måste kontrollera innan du använder det |
| Type guard | En funktion som returnerar `value is T` |

## Efter passet

- [TypeScript-handboken: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Övningar på codington.io](https://codington.io/typescript)
