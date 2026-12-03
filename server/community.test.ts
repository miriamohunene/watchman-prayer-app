import { describe, expect, it } from "vitest";
import { submitReviewInput, submitTestimonyInput } from "../shared/community";

describe("WatchMan community submission contracts", () => {
  it("trims and accepts a meaningful testimony", () => {
    const parsed = submitTestimonyInput.parse({
      title: "  God made a way  ",
      content: "  I found steady peace while praying through a difficult season.  ",
    });
    expect(parsed).toEqual({
      title: "God made a way",
      content: "I found steady peace while praying through a difficult season.",
    });
  });

  it("requires a five-point review rating and written content", () => {
    expect(submitReviewInput.parse({ rating: 5, content: "A peaceful, helpful prayer companion." })).toEqual({
      rating: 5,
      content: "A peaceful, helpful prayer companion.",
    });
    expect(() => submitReviewInput.parse({ rating: 0, content: "Not valid" })).toThrow();
    expect(() => submitReviewInput.parse({ rating: 4, content: "" })).toThrow();
  });
});
