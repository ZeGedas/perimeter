import { Controller, Post, Body } from '@nestjs/common';
import * as net from 'net';

@Controller('webots')
export class WebotsController {
  private webotsSocket: net.Socket | null = null;
  private readonly WEBOTS_PORT = 5000;
  private isMockMode = false;

  constructor() {
    this.connectToWebots();
  }

  private connectToWebots() {
    this.webotsSocket = new net.Socket();
    
    this.webotsSocket.connect(this.WEBOTS_PORT, '127.0.0.1', () => {
      this.isMockMode = false;
      console.log('Connected to Webots C controller on port', this.WEBOTS_PORT);
    });
    
    this.webotsSocket.on('error', () => {
      if (!this.isMockMode) {
        console.log('⚠️  Webots nerastas. Įjungiamas MOCK (simuliacijos) režimas kūrimui.');
        this.isMockMode = true;
      }
    });
  }

  @Post('fly')
  async flyToLocation(@Body() body: { x?: number; y?: number }) {
    const x = body.x ?? 50;
    const y = body.y ?? 50;

    if (this.isMockMode) {
      console.log(`[MOCK] Gavau judesį! Imituoju skrydį į koordinates (${x}, ${y})`);
      return { success: true, message: `[MOCK] Flying to (${x}, ${y})` };
    }

    if (this.webotsSocket && !this.webotsSocket.destroyed) {
      this.webotsSocket.write('fly');
      console.log(`Flight command sent to Webots - flying to (${x}, ${y})`);
      return { success: true, message: `Flying to (${x}, ${y})` };
    } else {
      return { success: false, message: 'Webots controller not connected' };
    }
  }
}