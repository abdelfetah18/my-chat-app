import { defineType } from 'sanity'

export default defineType({
    name: "chat",
    title: "chat",
    type: "document",
    fields: [{
        name: "theme",
        title: "theme",
        type: "string"
    }]
});