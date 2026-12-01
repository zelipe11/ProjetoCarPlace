import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from './content';
import { Icon } from './icon';
import { ServiceCard } from './service-card';
@Component({ selector: 'app-home', imports: [RouterLink, Icon, ServiceCard], templateUrl: './home.html' })
export class Home { readonly content = inject(Content); }
