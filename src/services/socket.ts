import { io, Socket } from 'socket.io-client';

// Replace with your backend URL
const URL = 'http://localhost:8000';

class SocketService {
    public socket: Socket | null = null;

    connect(userId: string) {
        if (!this.socket) {
            this.socket = io(URL);
            this.socket.emit('join', userId);
            console.log('Connecting to socket with userID:', userId);
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
            console.log('Socket disconnected');
        }
    }

    sendMessage(senderId: string, receiverId: string, content: string) {
        if (this.socket) {
            this.socket.emit('sendMessage', { senderId, receiverId, content });
        }
    }

    onNewMessage(callback: (message: any) => void) {
        if (this.socket) {
            this.socket.on('newMessage', callback);
        }
    }

    offNewMessage() {
        if (this.socket) {
            this.socket.off('newMessage');
        }
    }
}

export default new SocketService();
