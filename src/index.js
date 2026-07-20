/**
 * DecodeLabs Project 3 - CI/CD Pipeline Basics
 * Main application module.
 * Exports utility functions that are tested in the pipeline.
 */

/**
 * Adds two numbers together.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts b from a.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Returns a greeting message.
 * @param {string} name
 * @returns {string}
 */
function greet(name) {
  return `Hello, ${name}! Welcome to DecodeLabs CI/CD Pipeline.`;
}

module.exports = { add, subtract, greet };

// Run as a standalone entry point
if (require.main === module) {
  console.log("🚀 DecodeLabs Project 3 - CI/CD Pipeline is LIVE!");
  console.log(greet("DevOps Engineer"));
  console.log(`  add(5, 3)      = ${add(5, 3)}`);
  console.log(`  subtract(10, 4) = ${subtract(10, 4)}`);
}
