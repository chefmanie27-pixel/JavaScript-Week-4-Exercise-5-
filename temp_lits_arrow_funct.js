// TODO: Create a multiline string using template literals
const multilineString = `This is line one!?
This is line two!?
This is line three!?`;

console.log(multilineString);

// TODO: Create a function that uses template literals for HTML generation
function generateHTML(name, age){
  return `<div>
    <h2>Name: ${name}</h2>
    <p>Age: ${age}</p>
  </div>`;
}

console.log(generateHTML("Yaghya", 67));

// TODO: Convert regular functions to arrow functions
  const generateHTMLArrow = (name, age) => {
    return `<div>
      <h2>Name: ${name}</h2>
      <p>Age: ${age}</p>
    </div>`;
  }

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);
