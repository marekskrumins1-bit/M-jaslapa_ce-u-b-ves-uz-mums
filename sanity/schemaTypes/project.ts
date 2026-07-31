import { defineType, defineField } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "object",
      fields: [
        { name: "lv", type: "string", title: "LV" },
        { name: "en", type: "string", title: "EN" },
        { name: "ru", type: "string", title: "RU" },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title.lv" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "object",
      fields: [
        { name: "lv", type: "text", title: "LV" },
        { name: "en", type: "text", title: "EN" },
        { name: "ru", type: "text", title: "RU" },
      ],
    }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "year", type: "number" }),
    defineField({
      name: "coverImage",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "object",
          fields: [
            { name: "lv", type: "string", title: "LV" },
            { name: "en", type: "string", title: "EN" },
            { name: "ru", type: "string", title: "RU" },
          ],
        },
      ],
    }),
  ],
});
