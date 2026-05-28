import { Controller, Post, Body, Get, HttpCode, HttpStatus } from '@nestjs/common';
import * as net from 'net';

@Controller('webots')
export class WebotsController {
  private webotsSocket: net.Socket | null = null;
  private readonly WEBOTS_PORT = 5000;
  private isMockMode = false;
  private lastCommandTime: Date | null = null;

  constructor() {
    this.connectToWebots();
  }

  private connectToWebots() {
    this.webotsSocket = new net.Socket();
    
    this.webotsSocket.connect(this.WEBOTS_PORT, '127.0.0.1', () => {
      this.isMockMode = false;
      console.log('Connected to Webots C controller on port', this.WEBOTS_PORT);
    });
    
    this.webotsSocket.on('error', (error) => {
      if (!this.isMockMode) {
        console.log('Webots not found. Running in MOCK mode for development.');
        this.isMockMode = true;
      }
    });

    this.webotsSocket.on('close', () => {
      console.log('Connection to Webots closed');
    });
  }

  @Post('fly')
  @HttpCode(HttpStatus.OK)
  async flyToLocation(@Body() body: { x?: number; y?: number }) {
    // Default coordinates if not provided
    const x = body.x ?? 33.0;
    const y = body.y ?? -32.0;

    // Validate coordinates
    if (typeof x !== 'number' || typeof y !== 'number' || isNaN(x) || isNaN(y)) {
      return { 
        success: false, 
        message: 'Invalid coordinates. Please provide valid numbers for x and y.' 
      };
    }

    const command = `fly ${x.toFixed(2)} ${y.toFixed(2)}\n`;
    console.log(`Sending flight command: ${command.trim()}`);

    if (this.isMockMode) {
      console.log(`[MOCK] Simulating flight to coordinates (${x}, ${y})`);
      return { 
        success: true, 
        message: `[MOCK] Flying to (${x}, ${y})`,
        isMock: true,
        command: command.trim()
      };
    }

    if (this.webotsSocket && !this.webotsSocket.destroyed) {
      try {
        this.webotsSocket.write(command);
        this.lastCommandTime = new Date();
        console.log(`Flight command sent successfully at ${this.lastCommandTime.toISOString()}`);
        
        return { 
          success: true, 
          message: `Flying to (${x}, ${y})`,
          coordinates: { x, y },
          timestamp: this.lastCommandTime
        };
      } catch (error) {
        console.error('Error sending command:', error);
        return { 
          success: false, 
          message: 'Failed to send command to Webots controller' 
        };
      }
    } else {
      return { 
        success: false, 
        message: 'Webots controller not connected. Make sure Webots is running.' 
      };
    }
  }

  @Get('status')
  async getStatus() {
    return {
      connected: !this.isMockMode && this.webotsSocket !== null && !this.webotsSocket.destroyed,
      mockMode: this.isMockMode,
      lastCommand: this.lastCommandTime,
      port: this.WEBOTS_PORT
    };
  }

  @Post('hover')
  async hover() {
    if (this.isMockMode) {
      console.log('[MOCK] Hover command received');
      return { success: true, message: '[MOCK] Hovering' };
    }

    if (this.webotsSocket && !this.webotsSocket.destroyed) {
      this.webotsSocket.write('hover\n');
      return { success: true, message: 'Hover command sent' };
    }
    
    return { success: false, message: 'Not connected to Webots' };
  }

  @Post('return')
  async returnHome() {
    if (this.isMockMode) {
      console.log('[MOCK] Return home command received');
      return { success: true, message: '[MOCK] Returning home' };
    }

    if (this.webotsSocket && !this.webotsSocket.destroyed) {
      this.webotsSocket.write('return\n');
      return { success: true, message: 'Return home command sent' };
    }
    
    return { success: false, message: 'Not connected to Webots' };
  }
}