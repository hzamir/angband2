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
  private isRehydrating = false;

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
    if (this.isRehydrating || !this.container?.nativeElement)
      return;
    this.isRehydrating = true;
    this.rehydrate();
    this.isRehydrating = false;
  }

  ngOnDestroy() {
    if (this.intersectionObserver)
      this.intersectionObserver.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
