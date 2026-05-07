/*========= type (description only)==================
    This is like saying:
     a person has a name
     a person has a age
    BUT… there is no actual person yet

    Simple meaning: You create your own rule for how data should look

    * type = a rule that tells what data should look like and what is allowed
 */
type Person = {
  name: string;
  //name = the label / property name
  //string = the kind of value it should hold
  //actual data = the value you assign later
  age: number;
};

const tae: Person = {
  name: "Erds",
  age: 25,
};

/* type is a way to define a custom type (or shape) for a value. It helps you describe what kind of data something should have.

      shape = structure
        The shape is:
        * must have name
        * must have age
*/
