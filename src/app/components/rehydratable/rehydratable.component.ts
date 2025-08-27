import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { Router } from '@angular/router';
import { RehydrateInterface } from './rehydrate.interface';

@Component({
  selector: 'app-rehydratable',
  standalone: true,
  template: `<div #container class="rehydratable"><ng-content></ng-content></div>`,
  styles: [`.rehydratable { width: 100%; height: 100%;}`]
})

export abstract class RehydratableComponent implements AfterViewInit, OnDestroy, RehydrateInterface {
  @ViewChild('container') container!: ElementRef;
  private intersectionObserver?: IntersectionObserver;
  protected destroy$ = new Subject<void>();

  protected constructor(protected router: Router) {
    // No route subscription needed - just let the child handle route checking
  }
  abstract rehydrate(): void;

  ngAfterViewInit() {
    const cb = (entries: IntersectionObserverEntry[]) => entries.some(entry =>entry.isIntersecting) && this.rehydrate();
    if (this.container?.nativeElement) {
      this.intersectionObserver = new IntersectionObserver(cb, { threshold: 0.1 }); // at 10% visibility
      this.intersectionObserver.observe(this.container.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.intersectionObserver)
      this.intersectionObserver.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
