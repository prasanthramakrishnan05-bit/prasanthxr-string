

export function isPalindrome(word) {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  const rev = clean.split("").reverse().join("");
  return clean === rev;
}

export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}