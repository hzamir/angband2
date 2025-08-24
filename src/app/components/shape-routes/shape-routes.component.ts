import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DraggableShapeComponent } from '../draggable-shape/draggable-shape.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shape-routes',
  standalone: true,
  imports: [CommonModule, DraggableShapeComponent],
  template: `
    <div class="shape-routes-container">
      <h1>Shape {{ shapeId }}</h1>
      <app-draggable-shape [shapeId]="shapeId"></app-draggable-shape>
    </div>
  `,
  styles: [`
    main {
      width: 100%;
      min-height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 1rem;
      box-sizing: inherit;
      position: relative;
    }

    .content {
      display: flex;
      justify-content: space-around;
      width: 100%;
      max-width: 1200px;
      margin-bottom: 3rem;
      gap: 2rem;
    }

    .left-side {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 600px;
      min-width: 400px;
    }

    .right-side {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 250px;
    }

    .divider {
      width: 1px;
      background: var(--red-to-pink-to-purple-vertical-gradient);
      margin-inline: 0.5rem;
      flex-shrink: 0;
    }

    .social-links {
      display: flex;
      align-items: center;
      gap: 0.73rem;
      margin-top: 1.5rem;
    }

    .social-links path {
      transition: fill 0.3s ease;
      fill: var(--gray-400);
    }

    .social-links a:hover svg path {
      fill: var(--gray-900);
    }

    h1 {
      margin-bottom: 1rem;
      text-align: center;
      color: var(--gray-900);
      font-size: 2.5rem;
    }

    app-draggable-shape {
      width: 100%;
      max-width: 350px;
      height: auto;
    }

    @media screen and (max-width: 650px) {
      .content {
        flex-direction: column;
        width: max-content;
        gap: 1rem;
      }

      .left-side {
        max-width: 100%;
        min-width: auto;
      }

      .right-side {
        min-width: auto;
      }

      .divider {
        height: 1px;
        width: 100%;
        background: var(--red-to-pink-to-purple-horizontal-gradient);
        margin-block: 1.5rem;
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
