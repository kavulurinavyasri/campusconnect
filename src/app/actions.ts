"use server";

import { findMyClass } from "@/ai/flows/find-my-class";
import type { FindMyClassInput, FindMyClassOutput } from "@/ai/flows/find-my-class";

export async function findMyClassAction(
  input: FindMyClassInput
): Promise<FindMyClassOutput | { error: string }> {
  try {
    const result = await findMyClass(input);
    return result;
  } catch (error) {
    console.error("Error in findMyClassAction:", error);
    return { error: "An unexpected error occurred. Please try again." };
  }
}
