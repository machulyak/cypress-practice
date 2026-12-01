const sum = require("../src/sum.cjs");

describe("sum", () => {
  test("adds two numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  test("adds negative numbers", () => {
    expect(sum(-2, -3)).toBe(-5);
  });
});
