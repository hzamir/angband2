import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { RehydrateInterface } from './rehydrate.interface';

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
  protected pendingScrollRestore: boolean = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      const currentUrl = this.router.url;
      if (this.shouldSetPendingScrollRestore(currentUrl)) {
        this.pendingScrollRestore = true;
        // Try to restore immediately if component is ready
        this.attemptImmediateRestore();
      }
    });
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
    // Find the child component that implements RehydrateInterface
    const childElement = this.container.nativeElement.querySelector('[data-rehydratable]');
    if (childElement && childElement.componentInstance) {
      const component = childElement.componentInstance;
      if (typeof component.rehydrate === 'function') {
        component.rehydrate();
      }
    }
  }

  // Method that subclasses can override to determine if scroll restoration should be pending
  protected shouldSetPendingScrollRestore(currentUrl: string): boolean {
    return false; // Default implementation - subclasses should override
  }

  // Method that subclasses can override to attempt immediate restoration
  protected attemptImmediateRestore(): void {
    // Default implementation does nothing - subclasses should override
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }
}
