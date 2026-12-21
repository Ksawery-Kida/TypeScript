function toFahrenheit(c: number): number { 
   return (c * 9 / 5 + 32);

}



function printTable(): void {
    for (let c = 0; c <= 100; c += 10) {
        const f = toFahrenheit(c);    
        
console.log(`${c}°C = ${f.toFixed(1)}°F`);   
    }
}

printTable();