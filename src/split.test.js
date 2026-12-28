import { split } from "./split";

test("shares add up even with a remainder", () => {
  const result = split("10.01", 10, 20, 3);
  expect(result.tip).toBe(150);
  expect(result.each * 3 + result.extra).toBe(1151);
  expect(split("1.235", 0, 0, 2)).toBeNull();
  expect(split("5", 0, 0, 0)).toBeNull();
});
