import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const createTopicSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(100),
  description: z.string().min(5, "Description must be at least 5 characters").max(500),
  category: z.enum(["SKILLS", "PRODUCTIVITY", "SCIENCE", "PROGRAMMING", "USER_SUBMITTED"]).default("SKILLS"),
});

export const createSuggestionSchema = z.object({
  nodeId: z.string().min(1, "Node ID is required"),
  type: z.enum(["ADD_NODE", "EDIT_NODE", "REMOVE_NODE"]),
  body: z.string().min(5, "Suggestion must be at least 5 characters").max(1000),
});
