// Del 4: Intersections
//
// En union är det ena ELLER det andra. En intersection är det ena OCH det andra.

export type Product = { name: string; price: number };
export type WithId = { id: string };
export type WithTimestamps = { createdAt: Date; updatedAt: Date };

// TODO: skriv type SavedProduct = Product & WithId & WithTimestamps.
// TODO: skapa en SavedProduct. Vad händer om du glömmer createdAt?
// TODO: jämför med interface SavedProduct extends Product, WithId { ... }. Vad är skillnaden att läsa?

export {};
