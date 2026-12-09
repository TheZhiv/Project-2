// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
const name = "Zhivko";
const city = "Ruse";
let visits = 0;
visits++;

show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age){
    let ageTxt;

    if(age < 12){
        ageTxt = "child";
    } else if(age < 65) {
        ageTxt = "adult";
    } else {
        ageTxt = "senior";
    }

    return ageTxt;
};

let ageEight = ticketLabel(8);
let ageThirty = ticketLabel(30);
let ageSeventy = ticketLabel(70);

show(`Age 8 is ${ageEight}`);
show(`Age 30 is ${ageThirty}`);
show(`Age 70 is ${ageSeventy}`);

// Task 3: Array of places

let places = ["CC", "IB", "MN", "DV", "KN"];


show(`There are ${places.length} places`);
show(`The fifth place is ${places[4]}`);

for (place of places){
  show(`${place}`);
};


// Task 4: Array of objects

let objects = [
  {title:"Chair", category:"Furniture", price:20},
  {title:"Table", category:"Furniture", price:30},
  {title:"Computer", category:"Technology", price:400},
  {title:"Mouse", category:"Technology", price:25}
];

  for (object of objects){
    show(`${object.title} is ${object.category} that costs $${object.price}`);
  };

// Task 5: Function with a loop (totalPrice)

let total = 0;

for (object of objects){
    total = total + object.price;
  };

show(`The total price is $${total}`);