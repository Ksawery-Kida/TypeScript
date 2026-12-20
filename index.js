"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let sales = 123_456_789;
function sales_stats(sales = 123_456_789) {
    console.log(sales);
}
let numbers = [1, 2, 3];
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
;
let mySize = Size.Medium;
console.log(mySize);
function KgToLbs(weight) {
    if (typeof weight === "number")
        return weight * 2.2;
    else
        return parseInt(weight) * 1.2;
}
KgToLbs('10kg');
KgToLbs(10);
function greet(name) {
    if (name)
        console.log(name.toUpperCase());
    else
        console.log('Hola!');
}
greet(null);
//# sourceMappingURL=index.js.map