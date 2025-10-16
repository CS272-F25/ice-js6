/**
 * Detects whether a string is a palindrome.
 * @param {string} str - The string to check.
 * @returns {boolean}
 */
function isPalindrome(str) {
  // your code here!
  // can you achieve this without a loop?
  // hint: use .split("") and .join("")
  return str === str.split("").toReversed().join("");
}

function test(str) {
  console.log(isPalindrome(str));
}

test("racecar");
test("tacocat");
test("hello");
// you may want to add more test cases
