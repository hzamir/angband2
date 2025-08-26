import { Component, Input, OnInit, ViewChild, OnDestroy, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { MockDataService, GridData } from '../../services/mock-data.service';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  template: `
    <div class="grid-container" #gridContainer>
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
export class DataGridComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() gridId: string = '';
  @ViewChild('gridContainer') gridContainer!: ElementRef;

  public gridApi!: GridApi;
  rowData: GridData[] = [];
  selectedRows: number = 0;
  scrollPosition: string = '0,0';
  private pendingScrollRestore: boolean = false;
  private destroy$ = new Subject<void>();
  private intersectionObserver?: IntersectionObserver;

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
    private router: Router,
    private mockDataService: MockDataService
  ) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      const currentUrl = this.router.url;
      if (currentUrl.includes(`/grid?id=${this.gridId}`)) {
        this.pendingScrollRestore = true;
        // Try to restore immediately if grid is ready
        this.attemptScrollRestore();
      }
    });
  }

  ngOnInit() {
    this.generateGridData();
  }

  ngAfterViewInit() {
    // Use IntersectionObserver to detect when component becomes visible
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver() {
    if (this.gridContainer?.nativeElement) {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && this.pendingScrollRestore) {
              // Component is visible again, try to restore scroll
              setTimeout(() => this.attemptScrollRestore(), 0);
            }
          });
        },
        { threshold: 0.1 } // Trigger when even 10% is visible
      );

      this.intersectionObserver.observe(this.gridContainer.nativeElement);
    }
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

  private attemptScrollRestore() {
    if (!this.gridApi || !this.scrollPosition || this.scrollPosition === '0,0') {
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

        this.pendingScrollRestore = false;
      }
    } catch (error) {
      // Grid not ready yet, will retry when component becomes visible
    }
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }
}
