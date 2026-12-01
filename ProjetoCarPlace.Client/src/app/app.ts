import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Content } from './content';
import { Icon } from './icon';
@Component({ selector: 'app-root', imports: [RouterLink, RouterLinkActive, RouterOutlet, Icon], templateUrl: './app.html' })
export class App {
  readonly content = inject(Content);
  readonly menuOpen = signal(false);
  readonly year = new Date().getFullYear();
  constructor() { inject(Router).events.subscribe(event => { if (event instanceof NavigationEnd) this.menuOpen.set(false); }); }
}
