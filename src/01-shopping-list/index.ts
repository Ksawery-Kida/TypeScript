// Shopping list: add items (counting duplicates), remove items, print the list.

const list = new Map<string, number>();

function add(item: string): void {
    list.set(item, (list.get(item) ?? 0) + 1);
}

function remove(item: string): void {
    if (!list.delete(item)) {
        console.log(`${item} nie ma na liście`);
    }
}

function show(): void {
    for (const [item, qty] of list) {
        console.log(`${item}: ${qty}`);
    }
}

add("mleko");
add("chleb");
add("mleko");
remove("chleb");
remove("ser"); // ser nie ma na liście
show();        // mleko: 2
