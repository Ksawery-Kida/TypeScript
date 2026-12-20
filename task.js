"use strict";
// adding to the shopping list program 
Object.defineProperty(exports, "__esModule", { value: true });
const dict = new Map();
function add(item) {
    if (dict.has(item)) {
        dict.set(item, dict.get(item) + 1);
    }
    else {
        dict.set(item, 1);
    }
}
function remove(item) {
    if (dict.has(item)) {
        dict.delete(item);
    }
    else {
        console.log(`${item} niema na liscie `);
    }
}
function show() {
    for (const [k, v] of dict) {
        console.log(`${k}: ${v}`);
    }
}
// wywołania
add("mleko");
add("chleb");
add("mleko");
remove("chleb");
remove("ser");
show();
//# sourceMappingURL=task.js.map