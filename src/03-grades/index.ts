// Grade statistics: sum, average, best/worst, passing vs failing (pass = 3+).

function stats(grades: number[]): void {
    if (grades.length === 0) {
        console.log("Brak ocen");
        return;
    }

    let sum = 0;
    let best = -Infinity;
    let worst = Infinity;
    let countPositive = 0;
    let countNegative = 0;

    for (const grade of grades) {
        sum += grade;
        best = Math.max(best, grade);
        worst = Math.min(worst, grade);
        if (grade >= 3) {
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
    console.log(`Ocen negatywnych mamy: ${countNegative}`);
}

stats([5, 3, 2, 4, 1, 6]);
// Suma: 21, Średnia: 3.50, best 6, worst 1, pozytywne 4, negatywne 2
stats([]);
// Brak ocen
