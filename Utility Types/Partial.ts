interface noPerson {
  name: string;
  age?: number;
}

const resultPerson: noPerson = { name: "erds" };

// Ipapasa lang dito yung types na gusto mong gawing optional lahat
// type SomePartial = Partial<noPerson>
// const quePerson: SomePartial ={

// }
