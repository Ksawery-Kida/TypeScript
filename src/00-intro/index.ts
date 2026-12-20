// TypeScript basics: type annotations, arrays, enums, union types, null checks.

const sales: number = 123_456_789;

function printSales(sales: number = 123_456_789): void {
    console.log(sales);
}

printSales(sales);

const numbers: number[] = [1, 2, 3];
console.log(numbers);

const enum Size { Small = 1, Medium, Large }
const mySize: Size = Size.Medium;
console.log(mySize); // 2

function kgToLbs(weight: number | string): number {
    const kg = typeof weight === "number" ? weight : parseFloat(weight);
    return kg * 2.2;
}

console.log(kgToLbs("10kg")); // 22
console.log(kgToLbs(10));     // 22

function greet(name: string | null): void {
    if (name) {
        console.log(name.toUpperCase());
    } else {
        console.log("Hola!");
    }
}

greet(null);    // Hola!
greet("ksawery"); // KSAWERY
