// Pangtanggal ng specific type sa union

interface omitPerson {
  name: string;
  age: number;
}

// So name age nalang madedetect nya kasi na omit na yung name.
type SomeOmit = Omit<omitPerson, "name">;
