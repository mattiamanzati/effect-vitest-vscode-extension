import {it, describe, expect} from "@effect/vitest"
import * as Effect from "effect/Effect"

describe("my test", () => {
    it("should pass plain", () => {
        expect(1).toBe(1)
    })
    it.effect("should pass with effect", () => Effect.gen(function*(){
        expect(1).toBe(1)
        return yield* Effect.log("Hello, world!")
    }))
})