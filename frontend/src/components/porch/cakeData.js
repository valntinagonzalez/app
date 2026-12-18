export const CAKE_TYPES = {
  classic: {
    label: "Classic Cake",
    sizes: [["4\" Smash Cake", 30], ["6\"", 40], ["8\"", 50], ["10\"", 65], ["12\"", 85], ["14\"", 105]],
    flavors: ["Vanilla", "Chocolate", "Marble"],
  },
  tresleches: {
    label: "Tres Leches",
    sizes: [["6\"", 45], ["8\"", 65], ["10\"", 75], ["12\"", 100], ["14\"", 120]],
    flavors: ["Original", "Chocolate", "Coffee", "Piña Colada"],
  },
};

export const FILLINGS = ["No filling", "Fresh strawberries", "Mixed berries", "Peach"];
export const FROSTINGS = ["Whipped cream frosting", "Cream cheese frosting"];
export const DRIPS = ["No drip", "White chocolate drip", "Chocolate drip"];

export const DECORATIONS = [
  { k: "classic", label: "Classic decoration", price: 0, note: "Included" },
  { k: "topper", label: "Personalized topper", price: 15, note: "+$15" },
  { k: "edible", label: "Edible image", price: 25, note: "+$25" },
  { k: "theme", label: "Custom theme", price: 30, note: "from +$30" },
];

export const OCCASIONS = ["Birthday", "Anniversary", "Baby shower", "Wedding", "Graduation", "Other"];
