import { defineType, defineField } from "sanity";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery image",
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
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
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
