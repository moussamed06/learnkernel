# TypeScript

### Notes on values

```typescript
const id = "P-1041";              // worked out: string
let kilos: number = 2.5;
const towns: string[] = [];

type Parcel = {
  id: string;
  kilos: number;
  note?: string;                  // may be missing
};
type Size = "S" | "M" | "L";      // one of these texts
```

`npx tsc` checks. `node file.ts` runs, and doesn’t check. Do both.

### Functions

```typescript
function price(kilos: number, express = false): number {
  return (4 + kilos * 1.5) * (express ? 2 : 1);
}
function last<T>(items: T[]): T | undefined {
  return items.at(-1);
}
```

Write types on parameters and results, and let TypeScript work out the rest.

### One shape for each state

```typescript run
type State =
  | { status: "waiting" }
  | { status: "moving"; place: string }
  | { status: "delivered"; signedBy: string };

function report(s: State): string {
  switch (s.status) {
    case "waiting": return "still here";
    case "moving": return `in ${s.place}`;
    case "delivered": return `signed for by ${s.signedBy}`;
  }
}

const parcels = new Map<string, State>([
  ["P-1", { status: "moving", place: "Bonn" }],
  ["P-2", { status: "waiting" }],
]);
for (const [id, state] of parcels) {
  console.log(id, report(state));
}
console.log(parcels.get("P-3")?.status ?? "no such parcel");
```

```output
P-1 in Bonn
P-2 still here
no such parcel
```

After a check, the type is narrower. In the case `"moving"`, there is a `place`. Add a fourth state, and the checker points at every `switch` with a gap.

### Every day

| Write | For |
| --- | --- |
| `typeof x === "string"` | finding out what it is |
| `x?.to ?? "none"` | something that may be missing |
| `Partial<T>`, `Pick<T, K>`, `Omit<T, K>` | a type from another one |
| `Record<Size, number>` | a table with every key |
| `import { type Parcel } from "./parcel.ts"` | a type from another file |

### Three mistakes

1. **`any` to silence an error.** It switches the checker off, here and in everything made from it. Use `unknown` and find out.
2. **Believing data from outside.** `const p: Parcel = JSON.parse(text)` checks nothing. The types are gone when the program runs, so test the values with an `if`.
3. **`strict` switched off.** Then null is allowed everywhere. It is on by default since TypeScript 6. In an older project, look for it in `tsconfig.json`.
