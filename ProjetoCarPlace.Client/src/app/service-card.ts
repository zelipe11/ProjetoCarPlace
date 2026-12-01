import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service } from './content';
import { Icon } from './icon';
@Component({ selector: 'app-service-card', imports: [RouterLink, Icon], template: `
<a class="service-card" [routerLink]="['/servicos', service().slug]">
  <div class="service-image"><img [src]="service().image" [alt]="service().alt" width="768" height="483" loading="lazy"><span class="service-category">{{service().category}}</span></div>
  <div class="service-copy"><app-icon [name]="service().icon"/><h3>{{service().shortName}}</h3><p>{{service().summary}}</p><span class="text-link">Conhecer serviço <span class="small-plus" aria-hidden="true">+</span></span></div>
</a>` })
export class ServiceCard { readonly service = input.required<Service>(); }
