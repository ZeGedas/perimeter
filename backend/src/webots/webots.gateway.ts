import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect
} from '@nestjs/websockets';
import { OnApplicationBootstrap } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import * as net from 'net';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
    credentials: true,
  },
  namespace: '/camera',
})
export class WebotsGateway implements OnGatewayConnection, OnGatewayDisconnect, OnApplicationBootstrap {
  @WebSocketServer()
  server!: Server;

  private cameraServer: net.Server | null = null;
  private cameraSocket: net.Socket | null = null;
  private readonly CAMERA_PORT = 5001;
  private readonly CAMERA_HOST = '0.0.0.0'; // Listen on all interfaces
  private logger = new Logger('WebotsGateway');
  private isReceiving = false;
  private frameCounter = 0;
  private connectedClients = new Set<string>();

  // This creates a TCP server that Webots can connect to
  onApplicationBootstrap() {
    this.logger.log('Starting camera TCP server on port ' + this.CAMERA_PORT);
    this.startCameraServer();
  }

  private startCameraServer() {
    this.cameraServer = net.createServer((socket) => {
      this.logger.log('✅ Webots camera client connected!');
      this.cameraSocket = socket;
      this.isReceiving = false;
      this.startReceivingFrames();
      
      socket.on('error', (err) => {
        this.logger.error(`Camera socket error: ${err.message}`);
        this.cameraSocket = null;
        this.isReceiving = false;
      });
      
      socket.on('close', () => {
        this.logger.warn('Webots camera client disconnected');
        this.cameraSocket = null;
        this.isReceiving = false;
      });
    });

    this.cameraServer.on('error', (err) => {
      this.logger.error(`Camera server error: ${err.message}`);
      // Try to restart the server after 5 seconds
      setTimeout(() => {
        this.logger.log('Attempting to restart camera server...');
        this.startCameraServer();
      }, 5000);
    });

    this.cameraServer.listen(this.CAMERA_PORT, this.CAMERA_HOST, () => {
      this.logger.log(`Camera TCP server listening on ${this.CAMERA_HOST}:${this.CAMERA_PORT}`);
      this.logger.log('Waiting for Webots to connect...');
    });
  }

  private startReceivingFrames() {
    if (this.isReceiving || !this.cameraSocket) return;
    
    this.isReceiving = true;
    let buffer = Buffer.alloc(0);
    let expectedWidth = 0;
    let expectedHeight = 0;
    let headerReceived = false;
    let expectedImageSize = 0;

    this.cameraSocket.on('data', (data: Buffer) => {
      buffer = Buffer.concat([buffer, data]);

      if (!headerReceived && buffer.length >= 8) {
        // Read header (width, height as integers)
        expectedWidth = buffer.readInt32LE(0);
        expectedHeight = buffer.readInt32LE(4);
        expectedImageSize = expectedWidth * expectedHeight * 4;
        headerReceived = true;
        
        // Remove header from buffer
        buffer = buffer.slice(8);
        this.logger.debug(`Frame header received: ${expectedWidth}x${expectedHeight} (${expectedImageSize} bytes)`);
      }

      if (headerReceived && buffer.length >= expectedImageSize) {
        // Extract complete frame
        const imageData = buffer.slice(0, expectedImageSize);
        buffer = buffer.slice(expectedImageSize);
        
        // Process and broadcast the frame
        this.processAndBroadcastFrame(imageData, expectedWidth, expectedHeight);
        
        // Reset for next frame
        headerReceived = false;
        expectedImageSize = 0;
        
        this.frameCounter++;
        if (this.frameCounter % 30 === 0) {
          this.logger.debug(`Received ${this.frameCounter} frames total`);
        }
      }
    });
  }

  private processAndBroadcastFrame(imageData: Buffer, width: number, height: number) {
    if (!this.server || this.connectedClients.size === 0) {
      return;
    }

    try {
      // Convert BGRA (Webots default) to RGBA for browser
      const rgbaData = Buffer.alloc(width * height * 4);
      
      for (let i = 0; i < width * height; i++) {
        const b = imageData[i * 4];
        const g = imageData[i * 4 + 1];
        const r = imageData[i * 4 + 2];
        const a = imageData[i * 4 + 3];
        
        rgbaData[i * 4] = r;
        rgbaData[i * 4 + 1] = g;
        rgbaData[i * 4 + 2] = b;
        rgbaData[i * 4 + 3] = a;
      }

      // Convert to base64 for easier transmission
      const base64Frame = rgbaData.toString('base64');
      
      // Broadcast to all connected clients
      this.server.emit('frame', {
        data: base64Frame,
        width: width,
        height: height,
        timestamp: Date.now(),
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Error processing frame: ${errorMessage}`);
    }
  }

  handleConnection(client: Socket) {
    this.connectedClients.add(client.id);
    this.logger.log(`Web browser client connected: ${client.id} (Total: ${this.connectedClients.size})`);
    
    // Send connection confirmation
    client.emit('connected', { 
      message: 'Connected to Webots camera stream',
      timestamp: Date.now()
    });
  }

  handleDisconnect(client: Socket) {
    this.connectedClients.delete(client.id);
    this.logger.log(`Web browser client disconnected: ${client.id} (Remaining: ${this.connectedClients.size})`);
  }

  // Clean up on module destruction
  onModuleDestroy() {
    if (this.cameraSocket) {
      this.cameraSocket.destroy();
    }
    if (this.cameraServer) {
      this.cameraServer.close();
    }
  }
}