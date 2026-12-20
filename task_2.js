"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function countWords(text) {
    const count = new Map();
    const words = text.toLowerCase().split(" ");
    for (const x of words) {
        if (count.has(x)) {
            count.set(x, count.get(x) + 1);
        }
        else {
            count.set(x, 1);
        }
    }
    for (const [k, v] of count) {
        console.log(`${k}: ${v}`);
    }
}
// testcases
countWords("Ala ma kota a kot ma Ale");
// ala: 1, ma: 2, kota: 1, a: 1, kot: 1, ale: 1
countWords("To TO to");
//# sourceMappingURL=task_2.js.map