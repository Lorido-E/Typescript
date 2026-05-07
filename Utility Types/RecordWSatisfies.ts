/*
    What satisfies does here
    It means:Check that this object matches NewRecord, but don’t force its type.
*/

type NewRecord = Record<string, number | string>;

const ourRecord = {
  name: "Erds",
  age: 123,
  city: "Gapan",
  zip: 3105,
} satisfies SomeRecord;
