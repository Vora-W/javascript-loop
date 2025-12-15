// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;

// Start coding here
minScore = scores[0]; // กำหนดค่าเริ่มต้นเป็นตัวแรก

for (let i = 0; i < scores.length; i++) {
    if (scores[i] < minScore) {
        minScore = scores[i];
    }
}

console.log(minScore); // Output: 3