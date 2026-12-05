import { defineType } from 'sanity'

export default defineType({
    name: "user",
    title: "user",
    type: "document",
    fields: [{
        name: "username",
        title: "username",
        type: "slug"
    }, {
        name: "email",
        title: "email",
        type: "string"
    }, {
        name: "password",
        title: "password",
        type: "string"
    }, {
        name: "bio",
        title: "bio",
        type: "string"
    }, {
        name: "profile_image",
        title: "profile_image",
        type: "image"
    }, {
        name: "cover_image",
        title: "cover_image",
        type: "image"
    }]
});