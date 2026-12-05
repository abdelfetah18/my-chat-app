import { defineType } from 'sanity'

export default defineType({
    name: "seen",
    title: "seen",
    type: "document",
    fields: [{
        name: "message",
        title: "message",
        type: "reference",
        to: [{
            type: "message"
        }]
    }, {
        name: "user",
        title: "user",
        type: "reference",
        to: [{
            type: "user"
        }]
    }, {
        name: "is_seen",
        title: "is_seen",
        type: "boolean"
    }]
});