function stats(grades: number[]): void { 
    let sum = 0;
    let best = grades[0]!;
    let worst = grades[0]!;
    let countPositive = 0; 
    let countNegative = 0;

    
    for (const x of grades) { 
        sum += x;
        best = Math.max(best, x);
        worst = Math.min(worst, x); 
        if (x >= 3) { 
            countPositive += 1;
        } else { 
            countNegative += 1;
        }
    }
    
    
    const avg = (sum / grades.length).toFixed(2);
    
    
    console.log(`Suma: ${sum}`);
    console.log(`Średnia: ${avg}`);
    console.log(`Najlepsza ocena to: ${best}`); 
    console.log(`Najgorsza ocena to: ${worst}`); 
    console.log(`Ocen pozytywnych mamy: ${countPositive}`); 
    console.log(`Ocen negaywnych mamy: ${countNegative}`);

}
