import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rehydratable',
  standalone: true,
  template: `
    <div #container class="rehydratable-container">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .rehydratable-container {
      width: 100%;
      height: 100%;
    }
  `]
})
export class RehydratableComponent implements AfterViewInit, OnDestroy {
  @ViewChild('container') container!: ElementRef;

  private intersectionObserver?: IntersectionObserver;
  protected destroy$ = new Subject<void>();

  constructor(protected router: Router) {
    // No route subscription needed - just let the child handle route checking
  }

  rehydrate(): void {
    throw new Error('Method not implemented.');
  }

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver() {
    if (this.container?.nativeElement) {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              // Component is visible again, invoke rehydrate on the child
              setTimeout(() => this.invokeRehydrate(), 0);
            }
          });
        },
        { threshold: 0.1 } // Trigger when even 10% is visible
      );

      this.intersectionObserver.observe(this.container.nativeElement);
    }
  }

  private invokeRehydrate() {
    // Safety check: ensure container is available
    if (!this.container?.nativeElement) {
      return; // Container not ready yet, skip rehydration
    }
    
    // Since DataGridComponent extends this class, call rehydrate on this instance
    this.rehydrate();
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }
}
