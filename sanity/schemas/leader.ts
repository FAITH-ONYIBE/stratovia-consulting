import { defineField, defineType } from "sanity";

export const leaderSchema = defineType({
  name: "leader",
  title: "Leadership Team",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Full Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", title: "Job Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "initials", title: "Initials (fallback)", type: "string" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 99 }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "bio", title: "Biography", type: "text", rows: 5, validation: (r) => r.required() }),
    defineField({
      name: "expertise",
      title: "Areas of Expertise",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "experience", title: "Experience Summary", type: "text", rows: 2 }),
  ],
  preview: {
    select: { title: "name", subtitle: "title", media: "photo" },
  },
  orderings: [{ title: "Display Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});