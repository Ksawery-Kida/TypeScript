// Word counter: count how many times each word appears (case-insensitive).

function countWords(text: string): Map<string, number> {
    const count = new Map<string, number>();
    const words = text.toLowerCase().split(/\s+/).filter(w => w !== "");
    for (const word of words) {
        count.set(word, (count.get(word) ?? 0) + 1);
    }
    return count;
}

function printCounts(count: Map<string, number>): void {
    for (const [word, n] of count) {
        console.log(`${word}: ${n}`);
    }
}

printCounts(countWords("Ala ma kota a kot ma Ale"));
// ala: 1, ma: 2, kota: 1, a: 1, kot: 1, ale: 1

printCounts(countWords("To TO  to"));
// to: 3
