let sales: number = 123_456_789;


function sales_stats(sales: number = 123_456_789 ) {
    console.log(sales)


}

let numbers: number[] = [ 1, 2, 3];

const enum Size {Small = 1, Medium, Large};
let mySize: Size = Size.Medium; 
console.log(mySize)


function KgToLbs(weight: number | string): number { 
    if (typeof weight === "number")
        return weight * 2.2;
    else
        return parseInt(weight) * 1.2;

}

KgToLbs('10kg');
KgToLbs(10);


function greet(name: string | null) {
    if (name)
        console.log(name.toUpperCase());
    else
        console.log('Hola!')



} 

greet(null);