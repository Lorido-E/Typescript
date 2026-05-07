//================= EXCLUDE ==================//

type ProgrammingLanguage = "Typescript" | "Javascript" | "Java";
type Animals = "Dog" | "Cat" | "Fish";

type progExclude = Exclude<Animals, "Dog">;
