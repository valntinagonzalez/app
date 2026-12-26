export const TRAY_SIZES = [
  { k: "small", label: "Small", price: 20, desc: "3 treats · drink, mini cake and one extra", slots: ["drink", "cake", "extra"] },
  { k: "medium", label: "Medium", price: 25, desc: "4 treats · drink, mini cake, sandwich and fruit", slots: ["drink", "cake", "sandwich", "fruit"] },
  { k: "large", label: "Large", price: 35, desc: "5 treats · drink, mini cake, sandwich, fruit and gelatin", slots: ["drink", "cake", "sandwich", "fruit", "gelatin"] },
];

// [name, price or null when pending]
export const TRAY_OPTIONS = {
  drink: { label: "Drink", items: [["Fresh green juice", 10], ["Orange juice", null], ["Smoothie", null], ["Americano 12 oz", 3], ["Café de Olla 12 oz", 4]] },
  cake: { label: "Mini cake flavor", items: [["Vanilla", 12], ["Chocolate", 12], ["Marble", 12]] },
  extra: { label: "Extra treat", items: [["Chocolate chip cookie", 1], ["Cake pop", 1.95], ["Flan", 5], ["Cheesecake", 5], ["Gelatin", 3.5]] },
  sandwich: { label: "Sandwich", items: [["Turkey sandwich", 7], ["Ham & cheese sandwich", null]] },
  fruit: { label: "Fruit", items: [["California fruit salad (small)", 9], ["Fresas con crema (small)", 8], ["Biónico (small)", 9.5]] },
  gelatin: { label: "Gelatin", items: [["Gelatin", 3.5], ["Hibiscus gelatin", 3.5]] },
};

export const TOPPINGS = ["Lettuce", "Tomato", "Avocado", "Onion", "Jalapeño"];
export const FLOWERS_PRICE = 10;
