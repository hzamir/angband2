import { Component, Input, OnInit, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ShapeState {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

@Component({
  selector: 'app-draggable-shape',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="shape-container">
      <h3>Shape {{ shapeId }}</h3>
      <div class="canvas-area">
        <div 
          #shapeElement
          class="draggable-shape"
          [style.left.px]="state.x"
          [style.top.px]="state.y"
          [style.width.px]="state.width"
          [style.height.px]="state.height"
          [style.background-color]="state.color"
          (mousedown)="onMouseDown($event)"
        ></div>
      </div>
      <div class="controls">
        <button (click)="changeColor()">Change Color</button>
        <button (click)="resize()">Resize</button>
        <button (click)="reset()">Reset</button>
        <span class="state-info">
          Position: ({{ state.x }}, {{ state.y }}) | Size: {{ state.width }}x{{ state.height }}
        </span>
      </div>
    </div>
  `,
  styles: [`
    .shape-container {
      border: 2px solid #ccc;
      border-radius: 8px;
      padding: 1rem;
      margin: 1rem;
      background: #f9f9f9;
      min-width: 300px;
    }

    .canvas-area {
      position: relative;
      width: 100%;
      height: 200px;
      border: 1px solid #ddd;
      background: white;
      margin: 1rem 0;
      overflow: hidden;
    }

    .draggable-shape {
      position: absolute;
      cursor: move;
      border: 2px solid #333;
      border-radius: 4px;
      user-select: none;
    }

    .draggable-shape:hover {
      border-color: #666;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }

    .controls button {
      padding: 0.5rem 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .controls button:hover {
      background: #f0f0f0;
    }

    .state-info {
      margin-left: auto;
      font-family: monospace;
      font-size: 0.8rem;
      color: #666;
    }
  `]
})
export class DraggableShapeComponent implements OnInit {
  @Input() shapeId: string = '';

  @ViewChild('shapeElement', { static: true }) shapeElement!: ElementRef;

  state: ShapeState = {
    x: 50,
    y: 50,
    width: 80,
    height: 60,
    color: '#ff6b6b'
  };

  private isDragging = false;
  private dragOffset = { x: 0, y: 0 };

  constructor() {}

  ngOnInit() {
    // Give each shape a different starting position and color
    const shapeNum = parseInt(this.shapeId);
    this.state.x = 50 + (shapeNum * 20);
    this.state.y = 50 + (shapeNum * 15);
    this.state.color = this.getRandomColor(shapeNum);
    
    console.log(`DraggableShapeComponent ${this.shapeId} initialized with state:`, this.state);
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (this.isDragging) {
      const container = this.shapeElement.nativeElement.parentElement;
      const rect = container.getBoundingClientRect();
      
      this.state.x = event.clientX - rect.left - this.dragOffset.x;
      this.state.y = event.clientY - rect.top - this.dragOffset.y;
      
      // Keep shape within bounds
      this.state.x = Math.max(0, Math.min(this.state.x, rect.width - this.state.width));
      this.state.y = Math.max(0, Math.min(this.state.y, rect.height - this.state.height));
      
      console.log(`Shape ${this.shapeId} moved to: (${this.state.x}, ${this.state.y})`);
    }
  }

  @HostListener('document:mouseup')
  onMouseUp() {
    this.isDragging = false;
  }

  onMouseDown(event: MouseEvent) {
    this.isDragging = true;
    const rect = this.shapeElement.nativeElement.getBoundingClientRect();
    this.dragOffset.x = event.clientX - rect.left;
    this.dragOffset.y = event.clientY - rect.top;
    event.preventDefault();
  }

  changeColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    const currentIndex = colors.indexOf(this.state.color);
    const nextIndex = (currentIndex + 1) % colors.length;
    this.state.color = colors[nextIndex];
    console.log(`Shape ${this.shapeId} color changed to: ${this.state.color}`);
  }

  resize() {
    this.state.width = Math.max(40, this.state.width + (Math.random() > 0.5 ? 20 : -20));
    this.state.height = Math.max(30, this.state.height + (Math.random() > 0.5 ? 15 : -15));
    console.log(`Shape ${this.shapeId} resized to: ${this.state.width}x${this.state.height}`);
  }

  reset() {
    const shapeNum = parseInt(this.shapeId);
    this.state.x = 50 + (shapeNum * 20);
    this.state.y = 50 + (shapeNum * 15);
    this.state.width = 80;
    this.state.height = 60;
    this.state.color = this.getRandomColor(shapeNum);
    console.log(`Shape ${this.shapeId} reset to initial state:`, this.state);
  }

  private getRandomColor(seed: number): string {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    return colors[seed % colors.length];
  }

  // Public method to get current state for debugging
  getCurrentState() {
    return { ...this.state };
  }
}
