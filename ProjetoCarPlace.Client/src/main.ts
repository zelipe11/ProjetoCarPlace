import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';
import { routes } from './app/routes';
import { environment } from './environments/environment';
bootstrapApplication(App, { providers: [provideHttpClient(), provideRouter(routes,
  withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
  ...(environment.staticSite ? [withHashLocation()] : [])
)] }).catch(console.error);
