import { it, describe, expect } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

describe("my test", () => {
  it.layer(Layer.empty)((it) => {
    it("should pass plain inside layer", () => {
      expect(1).toBe(1);
    });
    it.effect("should pass with effect inside layer", () =>
      Effect.gen(function* () {
        expect(1).toBe(1);
        return yield* Effect.log("Hello, world!");
      })
    );
  });
});
