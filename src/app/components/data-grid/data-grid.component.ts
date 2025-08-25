import { Component, Input, OnInit, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface GridData {
  id: number;
  name: string;
  value: number;
}

@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  template: `
    <div class="grid-container">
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
export class DataGridComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() gridId: string = '';

  @ViewChild('agGrid') agGrid!: any;

  public gridApi!: GridApi;
  rowData: GridData[] = [];
  selectedRows: number = 0;
  scrollPosition: string = '0,0';

  private destroy$ = new Subject<void>();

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

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      const currentUrl = this.router.url;
      if (currentUrl.includes(`/grid?id=${this.gridId}`)) {
        this.restoreScrollPosition();
      }
    });
  }

  ngOnInit() {
    this.generateGridData();
  }

  ngAfterViewInit() {
    if (this.agGrid && this.agGrid.api) {
      this.gridApi = this.agGrid.api;
      this.restoreScrollPosition();
    }
  }

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.restoreScrollPosition();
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
    this.rowData = [];
    for (let i = 1; i <= 100; i++) {
      this.rowData.push({
        id: i,
        name: `Item ${i}`,
        value: Math.floor(Math.random() * 1000)
      });
    }
  }

  private restoreScrollPosition() {
    if (!this.gridApi) {
      return;
    }

    if (this.scrollPosition && this.scrollPosition !== '0,0') {
      const [left, top] = this.scrollPosition.split(',').map(Number);

      setTimeout(() => {
        try {
          if (top > 0) {
            const rowIndex = Math.floor(top / 35);
            this.gridApi.ensureIndexVisible(rowIndex, 'top');
          }

          if (left > 0) {
            this.gridApi.ensureColumnVisible('id');
          }
        } catch (error) {
          // Silent error handling for production
        }
      }, 300);
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
