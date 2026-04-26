let password = "";
let strength = "Weak";
let score = 0;

function hasMinLength(pwd){
  return pwd.length >= 8;
}

function hasUpperCase(pwd) {
  return /[A-Z]/.test(pwd);
}

function hasLowerCase(pwd) {
  return /[a-z]/.test(pwd);
}

function hasNumber(pwd) {
  return /[0-9]/.test(pwd);
}

function hasSpecialChar(pwd) {
  return /[^A-Za-z0-9]/.test(pwd);
}
function calculateStrength(pwd) {
  score = 0;
  if(hasLowerCase(pwd)) score++
  if(hasUpperCase(pwd)) score++
  if(hasMinLength(pwd)) score++
  if(hasNumber(pwd)) score++
  if(hasSpecialChar(pwd)) score++

  if(score <= 1) strength = 'Weak';
  else if(score <= 3) strength = 'Medium';
  else strength = "Strong";
}

// calculateStrength("abc");
// console.log(score, strength); // Weak

// calculateStrength("Abc123");
// console.log(score, strength); // Medium

// calculateStrength("Abc123@!");
// console.log(score, strength); // Strong

// function countOccurences(array){
//   let count = {}
//  for (let char of array) {
//    count[char] = (count[char] || 0)+1;
//   }
//   return count;
// }

// console.log(countOccurences(['a','b','a']))