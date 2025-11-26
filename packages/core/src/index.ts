import * as Effect from "effect/Effect"
import { getUserNameById } from "./submodule/fn"

const program = Effect.forEach([1, 2, 3, 4], userId => getUserNameById(userId), { concurrency: "unbounded" }).pipe(
    Effect.onInterrupt(() => {
        return Effect.log("interrupted")
    }),
    Effect.ensuring(Effect.sync(() => {
        return
    })),
    Effect.repeatN(10),
    Effect.withSpan("program")
)

program.pipe(Effect.runPromise)

