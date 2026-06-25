import { defineField, defineType } from "sanity";

export const industrySchema = defineType({
  name: "industry",
  title: "Industries",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Industry Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 99 }),
    defineField({ name: "image", title: "Cover Image", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "overview", title: "Overview", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({
      name: "challenges",
      title: "Key Challenges",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "approach", title: "Our Approach", type: "text", rows: 3 }),
  ],
  preview: {
    select: { title: "name", media: "image" },
  },
});

export const capabilitySchema = defineType({
  name: "capability",
  title: "Capabilities",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Capability Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 99 }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({
      name: "benefits",
      title: "What We Deliver",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: { title: "name" },
  },
});