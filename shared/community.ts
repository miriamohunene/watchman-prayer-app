import { z } from "zod";

export const submitTestimonyInput = z.object({
  title: z.string().trim().min(3).max(180),
  content: z.string().trim().min(20).max(5000),
});

export const submitReviewInput = z.object({
  rating: z.number().int().min(1).max(5),
  content: z.string().trim().min(3).max(1200),
});

export type SubmitTestimonyInput = z.infer<typeof submitTestimonyInput>;
export type SubmitReviewInput = z.infer<typeof submitReviewInput>;
