// adding to the shopping list program 

const dict = new Map<string, number>();

function add(item: string): void { 
    if (dict.has(item)) { 
        dict.set(item, dict.get(item)! + 1);
    } else { 
        dict.set(item, 1); 
        }
}
    

function remove(item: string): void { 
    if (dict.has(item)) { 
        dict.delete(item);
    } else { 
        console.log(`${item} niema na liscie `); 
    }
}


function show(): void { 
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