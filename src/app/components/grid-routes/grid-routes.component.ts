import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataGridComponent } from '../data-grid/data-grid.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grid-routes',
  standalone: true,
  imports: [CommonModule, DataGridComponent],
  template: `
    <div class="grid-outlet">
      <h1>Grid {{ gridId }}</h1>
      <app-data-grid [gridId]="gridId"></app-data-grid>
    </div>
  `,
  styles: [`
    .grid-outlet {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      width: 100%;
      height: 100%;
      min-height: 600px;
      padding: 1rem;
    }

    h1 {
      margin-bottom: 1rem;
      text-align: center;
      color: var(--gray-900);
      font-size: 2.5rem;
    }

    app-data-grid {
      width: 100%;
      height: 100%;
      min-height: 500px;
      flex: 1;
    }

    @media screen and (max-width: 650px) {
      .grid-outlet {
        min-height: 500px;
      }
    }
  `]
})
export class GridRoutesComponent implements OnInit {
  gridId: string = '1';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.gridId = params['id'] || '1';
      console.log('Grid ID:', this.gridId);
    });
  }
}
