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
    console.log('RehydratableComponent ngAfterViewInit called');
    console.log('Container element:', this.container);
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver() {
    console.log('setupIntersectionObserver called');
    if (this.container?.nativeElement) {
      console.log('Container nativeElement found, setting up observer');
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              console.log('Component became visible, calling invokeRehydrate');
              // Component is visible again, invoke rehydrate on the child
              setTimeout(() => this.invokeRehydrate(), 0);
            }
          });
        },
        { threshold: 0.1 } // Trigger when even 10% is visible
      );

      this.intersectionObserver.observe(this.container.nativeElement);
      console.log('IntersectionObserver set up and observing');
    } else {
      console.log('Container nativeElement not found');
    }
  }

  private invokeRehydrate() {
    console.log(`invokeRehydrate Rehydrating component in route: ${this.router.url}`);
    // Safety check: ensure container is available
    if (!this.container?.nativeElement) {
      console.log(`invokeRehydrate returning! there is no native element: ${this.router.url}`);
      return; // Container not ready yet, skip rehydration
    }
    console.log('invokeRehydrate calling rehydrate on this component');
    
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
