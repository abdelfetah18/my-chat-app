import { defineType } from 'sanity'

export default defineType({
    name: "message",
    title: "message",
    type: "document",
    fields: [{
        name: "chat",
        title: "chat",
        type: "reference",
        to: [{
            type: "chat"
        }]
    }, {
        name: "user",
        title: "user",
        type: "reference",
        to: [{
            type: "user"
        }]
    }, {
        name: "message_content",
        title: "message_content",
        type: "string"
    }, {
        name: "message_type",
        title: "message_type",
        type: "string"
    }, {
        name: "message_image",
        title: "message_image",
        type: "image"
    }]
});