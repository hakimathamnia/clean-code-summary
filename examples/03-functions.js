// Chapter 3 – Functions
// Author: Hakim Athamnia (github.com/hakimathamnia)
// One long function that does everything vs. small functions that do one thing.

// ---------------------------------------------------------------
// BEFORE: one function, many responsibilities, a flag argument,
// several levels of abstraction mixed together
// ---------------------------------------------------------------
function processUser(u, sendMail) {
  if (!u.email || !u.email.includes("@")) {
    return -1; // error code
  }
  if (!u.name || u.name.trim().length < 2) {
    return -2; // another error code
  }
  const n = u.name.trim();
  const formatted = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
  const user = { name: formatted, email: u.email.toLowerCase(), createdAt: "2026-12-02" };
  if (sendMail) {
    console.log("  [mail] Welcome " + user.name + " -> " + user.email);
  }
  return user;
}

// ---------------------------------------------------------------
// AFTER: small functions, one level of abstraction each,
// exceptions instead of error codes, no flag argument
// ---------------------------------------------------------------
class ValidationError extends Error {}

function validateEmail(email) {
  if (!email || !email.includes("@")) {
    throw new ValidationError(`Invalid email: "${email}"`);
  }
}

function validateName(name) {
  if (!name || name.trim().length < 2) {
    throw new ValidationError(`Invalid name: "${name}"`);
  }
}

function capitalize(word) {
  const trimmed = word.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

function createUser({ name, email }) {
  validateName(name);
  validateEmail(email);
  return { name: capitalize(name), email: email.toLowerCase(), createdAt: "2026-12-02" };
}

function sendWelcomeEmail(user) {
  console.log(`  [mail] Welcome ${user.name} -> ${user.email}`);
}

function registerUser(userInput) {
  const user = createUser(userInput);
  sendWelcomeEmail(user);
  return user;
}

// Error handling is "one thing": it lives in its own function.
function safelyRegisterUser(userInput) {
  try {
    return registerUser(userInput);
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log(`  [error] ${error.message}`);
      return null;
    }
    throw error;
  }
}

// ---------------------------------------------------------------
console.log("Chapter 3 - Functions");
console.log("Before:", processUser({ name: "  hAKIM ", email: "Hakim@Example.com" }, true));
console.log("Before (error):", processUser({ name: "H", email: "hakim@example.com" }, false));

console.log("After :", safelyRegisterUser({ name: "  hAKIM ", email: "Hakim@Example.com" }));
console.log("After (error):", safelyRegisterUser({ name: "H", email: "hakim@example.com" }));
