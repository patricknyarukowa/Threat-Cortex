import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// No router for now: deep links are handled by reading/updating location.hash
// directly (see App). A HashLocationStrategy router can be added in the deploy
// phase if we want route-level handling.
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()],
};
