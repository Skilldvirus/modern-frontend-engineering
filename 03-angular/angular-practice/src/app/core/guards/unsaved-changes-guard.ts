
import { CanDeactivateFn } from '@angular/router';

export interface CanComponentDeactivate {
  canLeave: () => boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> =
  (component) => {
    return component.canLeave();
  };
