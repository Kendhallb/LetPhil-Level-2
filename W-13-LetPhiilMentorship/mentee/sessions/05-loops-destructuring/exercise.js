// ### 2. Parsons — count

// Goal output: `2` (how many scores are 60 or above)

// ```
// A   const scores = [72, 55, 91, 40];
// B   let count = 0;
// C   for (const score of scores) {
// D   if (score >= 60) {
// E   count = count + 1;
// F   }
// G   }
// H   console.log(count);
// X   count = 1;
// Y   let count;

// ABCDEFGH
const scores = [72, 55, 91, 40];
let count = 0;
for (const score of scores) {
    if (score>= 60) {
        count = count + 1;
    }
}
console.log(count)