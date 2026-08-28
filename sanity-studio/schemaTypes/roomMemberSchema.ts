import { defineType } from 'sanity'

export default defineType({
    name: "room_member",
    title: "room_member",
    type: "document",
    fields: [{
        name: "room",
        title: "room",
        type: "reference",
        to: [{
            type: "room"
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
            list: [{
                title: "admin",
                value: "admin"
            }, {
                title: "member",
                value: "member"
            }]
        }
    }]
});