/**
 * Socket.io Chat Service
 * Real-time bidirectional communication for booking-related chats
 */

import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
  }

  /**
   * Connect to Socket.io server
   */
  connect(token) {
    if (this.socket?.connected) return;

    this.socket = io(SOCKET_URL, {
      auth: {
        token
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket.id);
      this.connected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
      this.connected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  /**
   * Join a chat room for a booking
   */
  joinRoom(bookingId) {
    if (!this.socket?.connected) {
      console.warn('Socket not connected');
      return;
    }
    this.socket.emit('joinRoom', { bookingId });
  }

  /**
   * Leave a chat room
   */
  leaveRoom(bookingId) {
    if (!this.socket?.connected) return;
    this.socket.emit('leaveRoom', { bookingId });
  }

  /**
   * Send a message
   */
  sendMessage(bookingId, message) {
    if (!this.socket?.connected) {
      console.warn('Socket not connected');
      return;
    }
    this.socket.emit('sendMessage', {
      bookingId,
      message,
      timestamp: new Date()
    });
  }

  /**
   * Send typing indicator
   */
  sendTyping(bookingId) {
    if (!this.socket?.connected) return;
    this.socket.emit('typing', { bookingId });
  }

  /**
   * Listen for incoming messages
   */
  onMessage(callback) {
    if (!this.socket) return;
    this.socket.on('receiveMessage', callback);
  }

  /**
   * Listen for typing indicators
   */
  onTyping(callback) {
    if (!this.socket) return;
    this.socket.on('userTyping', callback);
  }

  /**
   * Listen for room joined
   */
  onRoomJoined(callback) {
    if (!this.socket) return;
    this.socket.on('roomJoined', callback);
  }

  /**
   * Disconnect socket
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.connected = false;
    }
  }

  /**
   * Check if socket is connected
   */
  isConnected() {
    return this.connected && this.socket?.connected;
  }
}

export default new SocketService();
