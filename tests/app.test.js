/**
 * DecodeLabs Project 3 - Unit Tests
 * Uses Node.js built-in test runner (no extra dependencies needed).
 * These tests are automatically run by the GitHub Actions CI pipeline.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, greet } = require("../src/index.js");

// ─── add() tests ────────────────────────────────────────────────────────────

test("add: 2 + 3 should equal 5", () => {
  assert.equal(add(2, 3), 5);
});

test("add: negative numbers work correctly", () => {
  assert.equal(add(-4, 4), 0);
});

test("add: returns a number type", () => {
  assert.equal(typeof add(1, 1), "number");
});

// ─── subtract() tests ────────────────────────────────────────────────────────

test("subtract: 10 - 4 should equal 6", () => {
  assert.equal(subtract(10, 4), 6);
});

test("subtract: result can be negative", () => {
  assert.equal(subtract(3, 7), -4);
});

// ─── greet() tests ───────────────────────────────────────────────────────────

test("greet: returns a string containing the name", () => {
  const message = greet("Alice");
  assert.ok(message.includes("Alice"));
});

test("greet: contains DecodeLabs branding", () => {
  const message = greet("Bob");
  assert.ok(message.includes("DecodeLabs"));
});
