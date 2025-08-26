import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';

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
  
  // Public observable that parent components can subscribe to for rehydration events
  rehydrate$ = new Subject<void>();

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver() {
    if (this.container?.nativeElement) {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              // Component is visible again, emit rehydration event
              setTimeout(() => this.rehydrate$.next(), 0);
            }
          });
        },
        { threshold: 0.1 } // Trigger when even 10% is visible
      );

      this.intersectionObserver.observe(this.container.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    this.rehydrate$.next();
    this.rehydrate$.complete();
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Method that subclasses can override if they need custom rehydration logic
  protected rehydrate(): void {
    // Default implementation just emits the event
    this.rehydrate$.next();
  }
}
