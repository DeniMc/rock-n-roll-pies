import { describe, expect, it } from "vitest"; 

describe ("Example Suite", () => {
    it("should pass", () => {
        const sum = 2 + 2
        expect (sum).to.equal(4)
    })
})