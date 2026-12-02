import { expect, it } from "vitest"
import { moonPhase } from "./moonPhase"

it("names the known new moon", () => {
  expect(moonPhase(new Date(Date.UTC(2000, 0, 6, 18, 14)))).toBe("New moon")
})

it("names a full moon about 15 days later", () => {
  expect(moonPhase(new Date(Date.UTC(2000, 0, 21, 12)))).toBe("Full moon")
})
