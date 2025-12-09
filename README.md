# ConnectHub - Real-Time Communication App

A comprehensive video conferencing and collaboration platform built with WebRTC, Firebase, and vanilla JavaScript.

## Features

- 🎥 **Multi-user Video Calling** - WebRTC-based peer-to-peer video calls
- 🖥️ **Screen Sharing** - Share your screen with other participants
- 💬 **Real-time Chat** - Encrypted messaging with Firebase Firestore
- 🎨 **Collaborative Whiteboard** - Draw and collaborate in real-time
- 📁 **File Sharing** - Upload and download files via Firebase Storage
- 🔐 **Authentication** - Secure user authentication with Firebase Auth
- 🎨 **Modern UI** - Beautiful dark theme with glassmorphism effects

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **WebRTC**: SimplePeer for peer-to-peer connections
- **Signaling**: Socket.io server
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Server**: Node.js with Express

## Prerequisites

- Node.js (v14 or higher)
- A Firebase account and project
- Modern web browser with WebRTC support

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable the following services:
   - **Authentication** → Enable Email/Password provider
   - **Firestore Database** → Create database in test mode
   - **Storage** → Set up storage bucket

4. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps" → Web app
   - Copy the configuration object

5. Update `js/config.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Run the Application

Start the signaling server:

```bash
npm start
```

The server will run on `http://localhost:3000`

### 4. Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. **Sign Up / Login**
   - Create a new account or login with existing credentials
   - Your display name will be shown to other participants

2. **Create or Join a Room**
   - Click "New Meeting" to create a new room
   - Or enter a room code and click "Join" to join an existing room
   - Share the room code with others to invite them

3. **Video Controls**
   - Mute/Unmute microphone
   - Turn camera on/off
   - Share your screen
   - Leave the room

4. **Collaboration Features**
   - Click chat icon to open messaging panel
   - Click whiteboard icon to draw collaboratively
   - Click file icon to share files with participants

## Project Structure

```
communicate-app/
├── index.html              # Landing page with auth
├── room.html               # Video conference room
├── server.js               # Socket.io signaling server
├── package.json            # Dependencies
├── styles/
│   ├── main.css           # Global styles and design system
│   └── room.css           # Room-specific styles
└── js/
    ├── config.js          # Firebase & WebRTC configuration
    ├── auth.js            # Authentication module
    ├── app.js             # Main app logic (landing page)
    ├── encryption.js      # Message encryption utilities
    ├── webrtc.js          # WebRTC manager
    ├── signaling.js       # Socket.io signaling manager
    ├── chat.js            # Chat functionality
    ├── whiteboard.js      # Collaborative whiteboard
    ├── fileShare.js       # File sharing module
    └── room.js            # Room controller
```

## Security Notes

- **Firebase Security Rules**: The default setup uses test mode. For production, set up proper security rules in Firestore and Storage.
- **Encryption**: Chat messages use basic XOR encryption. For production, use a robust encryption library like `crypto-js`.
- **HTTPS**: WebRTC requires HTTPS in production. Use SSL certificates when deploying.

## Limitations

- WebRTC peer-to-peer works best for 2-4 participants
- For larger groups (5+), consider using a media server like Jitsi or mediasoup
- `localhost` is treated as secure for development; production requires HTTPS

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS 11+)
- Opera

## Troubleshooting

**Issue**: Camera/microphone not working
- Check browser permissions
- Ensure you're using HTTPS or localhost
- Try a different browser

**Issue**: Can't connect to other participants
- Check firewall settings
- Ensure signaling server is running
- Verify Firebase configuration

**Issue**: Files not uploading
- Check Firebase Storage rules
- Verify storage bucket configuration
- Check file size limits

## Future Enhancements

- [ ] Recording functionality
- [ ] Virtual backgrounds
- [ ] Reactions and emojis
- [ ] Breakout rooms
- [ ] Waiting room
- [ ] Host controls

## License

MIT License - Feel free to use and modify for your projects!

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
