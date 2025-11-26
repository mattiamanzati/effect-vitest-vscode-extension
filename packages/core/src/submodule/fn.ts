import { Effect } from "effect"

const internalImpl = Effect.fn("internalImpl")(function* (userId: number) {
    yield* Effect.annotateCurrentSpan("userId", userId)
    yield* Effect.annotateCurrentSpan("complex", { userId})
})

export const getUserNameById = Effect.fn("getUserNameById")(function* (userId: number) {
    yield* Effect.annotateCurrentSpan("userId", userId)
    yield* Effect.sleep(500 * userId);
    return yield* internalImpl(userId);
})




