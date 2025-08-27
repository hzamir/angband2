import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { Router } from '@angular/router';
import { MockDataService, GridData } from '../../services/mock-data.service';
import { RehydratableComponent } from '../rehydratable/rehydratable.component';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  template: `
    <div #container class="grid-container">
      <h3>Grid {{ gridId }}</h3>
      
      <!-- Working container that makes the grid render -->
      <div style="width: 800px; height: 500px;">
        <ag-grid-angular
          #agGrid
          class="ag-theme-alpine"
          [rowData]="rowData"
          [columnDefs]="columnDefs"
          [defaultColDef]="defaultColDef"
          [animateRows]="true"
          [rowHeight]="35"
          (gridReady)="onGridReady($event)"
          (bodyScroll)="onBodyScroll($event)"
          (selectionChanged)="onSelectionChanged($event)"
          style="width: 100%; height: 100%;">
        </ag-grid-angular>
      </div>
    </div>
  `,
  styles: [`
    .grid-container {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 1rem;
      min-height: 600px;
    }

    h3 {
      margin: 0 0 1rem 0;
      color: var(--gray-900);
      font-size: 1.5rem;
    }

    ag-grid-angular {
      flex: 1;
      border: 1px solid #ddd;
      border-radius: 4px;
      width: 100%;
      height: 500px;
      min-height: 500px;
    }

    @media screen and (max-width: 650px) {
      .grid-container {
        min-height: 500px;
      }

      ag-grid-angular {
        height: 400px;
        min-height: 400px;
      }
    }
  `]
})
export class DataGridComponent extends RehydratableComponent implements OnInit {
  @Input() gridId: string = '';

  public gridApi!: GridApi;
  rowData: GridData[] = [];
  selectedRows: number = 0;
  scrollPosition: string = '0,0';

  columnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 80, sortable: true, filter: true },
    { field: 'name', headerName: 'Name', width: 200, sortable: true, filter: true, editable: true },
    { field: 'value', headerName: 'Value', width: 150, sortable: true, filter: true, editable: true }
  ];

  defaultColDef: ColDef = {
    resizable: true,
    sortable: true,
    filter: true
  };

  constructor(
    private mockDataService: MockDataService,
    router: Router
  ) {
    super(router); // Pass Router to parent constructor
  }

  ngOnInit() {
    this.generateGridData();
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  onBodyScroll(event: any) {
    const newScrollPosition = `${event.left},${event.top}`;
    if (newScrollPosition !== this.scrollPosition) {
      this.scrollPosition = newScrollPosition;
    }
  }

  onSelectionChanged(event: any) {
    this.selectedRows = this.gridApi.getSelectedRows().length;
  }

  generateGridData() {
    this.rowData = this.mockDataService.generateGridData(100);
  }

  // Implementation of RehydrateInterface
  override rehydrate(): void {
    console.log('rehydrating');
    // Always check if this is a grid route that needs scroll restoration
    const currentUrl = this.router.url;
    if (currentUrl.includes(`/grid?id=${this.gridId}`)) {
      // Try to restore immediately if grid is ready
      this.attemptScrollRestore();
    }
  }

  private attemptScrollRestore() {
    console.log(`attemptScrollRestore`);
    if (!this.gridApi || !this.scrollPosition) {
      return;
    }

    const [left, top] = this.scrollPosition.split(',').map(Number);

    try {
      // Check if grid is ready for scroll operations
      if (this.gridApi.getDisplayedRowCount() > 0) {
        if (top > 0) {
          const rowIndex = Math.floor(top / 35);
          this.gridApi.ensureIndexVisible(rowIndex, 'top');
        }

        if (left > 0) {
          this.gridApi.ensureColumnVisible('id');
        }
      }
    } catch (error) {
      // Grid not ready yet, will retry when component becomes visible
    }
  }
}
