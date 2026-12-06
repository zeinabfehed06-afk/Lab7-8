// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1
const studentName = "Zeinab";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;

show(`Hello, ${studentName} from ${city}. Visits: ${visits}`);


// Task 2 (Return ticket type)
function ticketLabel(age) {
    if (age < 12) {
        return "Child";
    } else if (age < 65) {
        return "Adult";
    } else {
        return "Senior";
    }
}

show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));


// Task 3
const places = ["Mississauga", "Toronto", "Oakville", "Ottawa", "Brampton"];

show(places.length);
show(places[places.length - 1]);

for (const place of places) {
    show(place);
}


// Task 4
const products = [
    {title: "Coffee", category: "Drinks", price: 3},
    {title: "Cookie", category: "Snacks", price: 2},
    {title: "Sandwich", category: "Meals", price: 7},
    {title: "Tea", category: "Drinks", price: 2}
];

for (const product of products) {
    show(`${product.title}: $${product.price}`);
}


// Task 5 (total price)
function totalPrice(items) {
    let total = 0;

    for (const item of items) {
        total = total + item.price;
    }

    return total;
}

show(`Total price: $${totalPrice(products)}`);