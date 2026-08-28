import { defineType } from 'sanity'

export default defineType({
    name: "room",
    title: "room",
    type: "document",
    fields: [
        {
            name: "chat",
            title: "chat",
            type: "reference",
            to: [{
                type: "chat"
            }]
        },
        {
            name: "name",
            title: "name",
            type: "string"
        },
        {
            name: "bio",
            title: "bio",
            type: "string"
        },
        {
            name: "profile_image",
            title: "profile_image",
            type: "image"
        },
        {
            name: "cover_image",
            title: "cover_image",
            type: "image"
        },
        {
            name: "is_public",
            title: "is_public",
            type: "boolean"
        },
        {
            name: "password",
            title: "password",
            type: "string"
        }
    ],
});