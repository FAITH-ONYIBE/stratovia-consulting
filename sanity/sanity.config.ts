import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "stratovia-studio",
  title: "Stratovia CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Stratovia Content")
          .items([
            S.listItem().title("Insights").schemaType("insight").child(S.documentTypeList("insight")),
            S.listItem().title("Case Studies").schemaType("caseStudy").child(S.documentTypeList("caseStudy")),
            S.listItem().title("Leadership Team").schemaType("leader").child(S.documentTypeList("leader")),
            S.listItem().title("Industries").schemaType("industry").child(S.documentTypeList("industry")),
            S.listItem().title("Capabilities").schemaType("capability").child(S.documentTypeList("capability")),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});