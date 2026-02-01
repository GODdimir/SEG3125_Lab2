// Array of products (>=10), each product is an object
var products = [
  { name: "Broccoli",       vegetarian: true,  glutenFree: true,  organic: true,  price: 1.99 },
  { name: "Wheat Bread",    vegetarian: true,  glutenFree: false, organic: false, price: 2.35 },
  { name: "Salmon",         vegetarian: false, glutenFree: true,  organic: true,  price: 10.00 },
  { name: "Apples",         vegetarian: true,  glutenFree: true,  organic: false, price: 3.49 },
  { name: "Brown Rice",     vegetarian: true,  glutenFree: true,  organic: true,  price: 4.29 },
  { name: "Pasta",          vegetarian: true,  glutenFree: false, organic: false, price: 2.99 },
  { name: "Tofu",           vegetarian: true,  glutenFree: true,  organic: true,  price: 3.79 },
  { name: "Eggs",           vegetarian: false, glutenFree: true,  organic: false, price: 4.59 },
  { name: "Milk",           vegetarian: false, glutenFree: true,  organic: false, price: 3.09 },
  { name: "Cheddar Cheese", vegetarian: false, glutenFree: true,  organic: true,  price: 6.49 },
  { name: "Lettuce",        vegetarian: true,  glutenFree: true,  organic: false, price: 1.69 }
];

// prefs = { vegetarian: bool, glutenFree: bool, organicPref: "Any"|"PreferOrganic"|"OrganicOnly"|"NonOrganicOnly" }
// Return an array of product objects filtered + sorted.
function restrictListProducts(prods, prefs) {
  let filtered = prods.filter(p => {
    // AND logic for multiple restrictions:
    if (prefs.vegetarian && !p.vegetarian) return false;
    if (prefs.glutenFree && !p.glutenFree) return false;

    // Organic preference:
    if (prefs.organicPref === "OrganicOnly" && !p.organic) return false;
    if (prefs.organicPref === "NonOrganicOnly" && p.organic) return false;

    return true;
  });

  // Sort:
  // - If PreferOrganic: organic items first, then by price
  // - Otherwise: by price
  filtered.sort((a, b) => {
    if (prefs.organicPref === "PreferOrganic") {
      if (a.organic !== b.organic) return (a.organic ? -1 : 1);
    }
    if (a.price !== b.price) return a.price - b.price;
    return a.name.localeCompare(b.name);
  });

  return filtered;
}

function getTotalPrice(chosenProducts) {
  let totalPrice = 0;
  for (let i = 0; i < products.length; i += 1) {
    if (chosenProducts.indexOf(products[i].name) > -1) {
      totalPrice += products[i].price;
    }
  }
  return totalPrice;
}
