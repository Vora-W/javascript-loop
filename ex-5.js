// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here
for (let char in companyName) {
    let charNumber = Number(char) + 1;
    console.log(`Number ${charNumber} character is ${companyName[char]}`);
};