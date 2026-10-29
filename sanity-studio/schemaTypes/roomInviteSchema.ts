import { defineType } from 'sanity'

export default defineType({
    name: 'room_invite',
    title: 'Room invite',
    type: 'document',
    fields: [
        { name: 'token', title: 'Token', type: 'string', validation: rule => rule.required() },
        { name: 'room', title: 'Room', type: 'reference', to: [{ type: 'room' }], validation: rule => rule.required() },
        { name: 'created_by', title: 'Created by', type: 'reference', to: [{ type: 'user' }], validation: rule => rule.required() },
        { name: 'expires_at', title: 'Expires at', type: 'datetime', validation: rule => rule.required() },
    ],
})
