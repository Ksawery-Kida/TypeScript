// String tools: reverse word order, check palindromes.

function reverseWords(text: string): string {
    return text.split(" ").reverse().join(" ");
}

function isPalindrome(text: string): boolean {
    const s = text.toLowerCase();
    let a = 0;
    let b = s.length - 1;

    while (a < b) {
        if (s[a] !== s[b]) {
            return false;
        }
        a += 1;
        b -= 1;
    }
    return true;
}

console.log(reverseWords("ala ma kota")); // kota ma ala
console.log(isPalindrome("Kajak"));       // true
console.log(isPalindrome("kot"));         // false
