import { defineType } from 'sanity'

export default defineType({
    name: "friend",
    title: "friend",
    type: "document",
    fields: [{
        name: "inviter",
        title: "inviter",
        type: "reference",
        to: [{
            type: "user"
        }]
    }, {
        name: "user",
        title: "user",
        type: "reference",
        to: [{
            type: "user"
        }]
    }, {
        name: "state",
        title: "state",
        type: "string",
        options: {
            list: [{
                title: "accepted",
                value: "accepted"
            }, {
                title: "refused",
                value: "refused"
            }, {
                title: "requested",
                value: "requested"
            }]
        }
    }]
});