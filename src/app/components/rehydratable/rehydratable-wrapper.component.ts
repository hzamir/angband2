import { Component, OnDestroy } from '@angular/core';
import { RehydratableComponent } from './rehydratable.component';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-rehydratable-wrapper',
  standalone: true,
  template: `
    <div class="rehydratable-container">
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
export class RehydratableWrapperComponent extends RehydratableComponent {
  rehydrate$ = new Subject<void>();

  protected rehydrate(): void {
    // Emit the rehydration event for parent components to listen to
    this.rehydrate$.next();
  }

  override ngOnDestroy() {
    this.rehydrate$.complete();
    super.ngOnDestroy();
  }
}
