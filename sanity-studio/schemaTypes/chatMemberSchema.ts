import { defineType } from 'sanity'

export default defineType({
    name: "chat_member",
    title: "chat_member",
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
        name: "role",
        title: "role",
        type: "string",
        options: {
            list: [
                {
                    title: "admin",
                    value: "admin"
                }, {
                    title: "member",
                    value: "member"
                }
            ],
        }
    }]
});