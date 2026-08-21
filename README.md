# Chat App

This is a chat application built using **Next.js**, **TailwindCSS**, and **Sanity.io**.

### Live Preview
Check out the app: [Live Demo](https://my-chat-app.onrender.com/)

---

## Features

1. **User Profiles**: Each user can set up a profile with a username, bio, profile picture, and cover photo.
2. **Friends System**: Users can send, accept, or reject friend requests.
3. **Direct Messaging**: Friends can send direct messages to each other.
4. **Chat Rooms**: Users can create customizable chat rooms and invite friends to join.
5. **Emoji Picker**: Express yourself using a wide range of emojis in your conversations.

---

## Technology Stack

- **Database**: Powered by [Sanity.io](https://sanity.io), a real-time content platform that allows seamless collaboration for building dynamic digital experiences.
  
- **Authentication & Authorization**: Managed using **JWT (JSON Web Token)**, implemented through middleware for secure access control.

- **API**: Built with **REST API** architecture, designed to support future mobile app integration.

- **Real-Time Communication**: Utilizes **WebSocket** for real-time messaging. The system is event-driven, where the WebSocket server listens for and emits events upon receiving data. The client follows a similar event-based structure to manage data exchange.
