import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DraggableShapeComponent } from '../draggable-shape/draggable-shape.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shape-routes',
  standalone: true,
  imports: [CommonModule, DraggableShapeComponent],
  template: `
    <div class="shape-outlet">
      <h1>Shape {{ shapeId }}</h1>
      <app-draggable-shape [shapeId]="shapeId"></app-draggable-shape>
    </div>
  `,
  styles: [`
    .shape-outlet {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      min-height: 400px;
    }

    h1 {
      margin-bottom: 1rem;
      text-align: center;
      color: var(--gray-900);
      font-size: 2.5rem;
    }

    app-draggable-shape {
      width: 100%;
      height: 100%;
      min-height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    @media screen and (max-width: 650px) {
      .shape-outlet {
        min-height: 300px;
      }
    }
  `]
})
export class ShapeRoutesComponent implements OnInit {
  shapeId: string = '1';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.shapeId = params['id'] || '1';
      console.log('Shape ID:', this.shapeId);
    });
  }
}
