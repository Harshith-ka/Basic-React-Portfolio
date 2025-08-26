import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
// Keep existing tables and add:
contact_messages: defineTable({
     name: v.string(),
     email: v.string(),
     message: v.string(),
     createdAt: v.optional(v.number()),
}),
});