// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
for (let i=0; i<companyName.length; i++) {
    let iReverse = - (i - (companyName.length - 1)); 
    console.log(iReverse);
    reversedCompanyName = reversedCompanyName + companyName[iReverse];
};

console.log(reversedCompanyName);