/**
 * Detects whether a string is a palindrome.
 * @param {string} str - The string to check.
 * @returns {boolean}
 */
function isPalindrome(str) {
  // your code here!
  let wasPalindrome = true;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== str[str.length - 1 - i]) {
      wasPalindrome = false;
    }
  }
  return wasPalindrome;
}

function test(str) {
  console.log(isPalindrome(str));
}

test("racecar");
test("tacocat");
test("hello"); // should return false
// you may want to add more test cases
