import { Controller, Post, Body } from '@nestjs/common';
import * as net from 'net';

@Controller('webots')
export class WebotsController {
  private webotsSocket: net.Socket | null = null;
  private readonly WEBOTS_PORT = 5000;

  constructor() {
    this.connectToWebots();
  }

  private connectToWebots() {
    this.webotsSocket = new net.Socket();
    
    this.webotsSocket.connect(this.WEBOTS_PORT, '127.0.0.1', () => {
      console.log('Connected to Webots C controller on port', this.WEBOTS_PORT);
    });
    
    this.webotsSocket.on('error', () => {
      console.log('Waiting for Webots controller to start...');
      setTimeout(() => this.connectToWebots(), 2000);
    });
  }

  @Post('fly')
  async flyToLocation(@Body() body: { x?: number; y?: number }) {
    if (this.webotsSocket && !this.webotsSocket.destroyed) {
      const x = body.x ?? 50;
      const y = body.y ?? 50;
      
      // Send command in the format your C controller expects
      this.webotsSocket.write('fly');
      
      console.log(`Flight command sent to Webots - flying to (${x}, ${y})`);
      return { success: true, message: `Flying to (${x}, ${y})` };
    } else {
      return { success: false, message: 'Webots controller not connected' };
    }
  }
}