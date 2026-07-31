import { defineType, defineField } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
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
      name: "description",
      type: "object",
      fields: [
        { name: "lv", type: "text", title: "LV" },
        { name: "en", type: "text", title: "EN" },
        { name: "ru", type: "text", title: "RU" },
      ],
    }),
    defineField({
      name: "order",
      type: "number",
      initialValue: 0,
    }),
  ],
});
