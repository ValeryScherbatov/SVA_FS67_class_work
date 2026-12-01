function subtractDiscount(price,discount){
    if(discount >=10 || discount < 0){
        return "Discount must be between 0 and 10";

    }
   return price-(price * discount);
}

const result1 = subtractDiscount(100, 0.2);
console.log(result1); // Output: 80
console.log(subtractDiscount(100, 1)); //  Output: "Discount must be between 0 and 10"
console.log(subtractDiscount(100, 0)); // Output: 100
console.log(subtractDiscount(100, -1)); // Output: "Discount must be between 0 and 10"
console.log(subtractDiscount(200, 0.15)); // Output: 170
console.log(subtractDiscount(100, 0.1)); // Output: 90


const substructDiscauntArrow = (price, discount) => {
    if(discount >=10 || discount < 0){
        return "Discount must be between 0 and 10";
    }
    return price-(price * discount);
}

const result2 = substructDiscauntArrow(100, 0.2);
console.log(result2); // Output: 80
console.log(substructDiscauntArrow(100, 1)); //  Output: "Discount must be between 0 and 10"
console.log(substructDiscauntArrow(100, 0)); // Output: 100
console.log(substructDiscauntArrow(100, -1)); // Output: "Discount must be between 0 and 10"
console.log(substructDiscauntArrow(200, 0.15)); // Output: 170
console.log(substructDiscauntArrow(100, 0.1)); // Output: 90    

const substructDiscauntArrow15 = (price) => { return price - (price * 0.15); }
console.log(substructDiscauntArrow15(100)); // Output: 85

function keepPrice(price){
    return price;
}
function calculatePrice(price, action){
    return action(price);
}

console.log(calculatePrice(100, keepPrice)); // Output: 100
console.log(calculatePrice(100, substructDiscauntArrow15)); // Output: 85