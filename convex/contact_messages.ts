import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { query } from "./_generated/server";

export const submitContactMessage_age = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("contact_messages", {
      name: args.name,
      email: args.email,
      message: args.message,
      createdAt: "",
    });
  },
});

export const getContactMessages_ges = query({
  handler: async (ctx) => {
    return await ctx.db.query("contact_messages")
   .order("desc")
   .collect();
  },
});
