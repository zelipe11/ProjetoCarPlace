import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { Content } from './content';
import { ServiceCard } from './service-card';
import { Icon } from './icon';
@Component({ selector: 'app-services', imports: [ServiceCard, RouterLink], template: `
<section class="page-intro"><div class="container"><p class="eyebrow">PROTEÇÃO · TECNOLOGIA · PERSONALIZAÇÃO</p><h1>Um carro como o seu.<br><em>Um cuidado à altura.</em></h1><p>Explore nossas soluções e encontre o próximo upgrade para o seu veículo.</p></div></section>
<section class="section catalog-section"><div class="container"><div class="filter-bar" role="group" aria-label="Filtrar serviços por categoria">@for (category of categories; track category) { <button [class.selected]="filter() === category" [attr.aria-pressed]="filter() === category" (click)="filter.set(category)">{{category}}</button> }<span role="status">{{filtered().length}} serviços</span></div><div class="service-grid">@for (service of filtered(); track service.slug) { <app-service-card [service]="service"/> }</div></div></section>
<section class="cta-band"><div class="container"><div><p class="eyebrow light">VAMOS ENCONTRAR A MELHOR OPÇÃO</p><h2>Em dúvida por onde começar?</h2></div><a class="button white" routerLink="/contato">Converse com a equipe</a></div></section>` })
export class Services {
  readonly content = inject(Content);
  readonly categories = ['Todos', 'Proteção', 'Tecnologia', 'Personalização'];
  readonly filter = signal('Todos');
  readonly filtered = computed(() => this.content.data()?.services.filter(service => this.filter() === 'Todos' || service.category === this.filter()) ?? []);
}
@Component({ selector: 'app-service-detail', imports: [RouterLink, Icon, ServiceCard], template: `
@if (service(); as item) {
<section class="section detail-section"><div class="container"><nav class="breadcrumb" aria-label="Caminho da página"><a routerLink="/">Início</a><span>/</span><a routerLink="/servicos">Serviços</a><span>/</span><span>{{item.shortName}}</span></nav><div class="detail-hero"><div><p class="eyebrow">{{item.category}}</p><h1>{{item.name}}</h1><p class="lead">{{item.summary}}</p><a class="button primary" routerLink="/contato" [queryParams]="{servico: item.slug}"><app-icon name="chat"/> Solicitar orçamento</a></div><img [src]="item.image" [alt]="item.alt" width="768" height="483"></div><div class="detail-body"><div><p class="eyebrow">FEITO PARA SUA ROTINA</p><h2>Mais valor para<br><em>cada trajeto.</em></h2><p>{{item.description}}</p></div><div class="benefit-panel"><h3>O que você encontra</h3><ul>@for (benefit of item.benefits; track benefit) { <li><app-icon name="check"/>{{benefit}}</li> }</ul><p class="product-note">{{item.note}}</p></div></div></div></section>
<section class="section related-section"><div class="container"><p class="eyebrow">CONTINUE EXPLORANDO</p><h2>Seu cuidado <em>por completo.</em></h2><div class="service-grid">@for (other of related(); track other.slug) { <app-service-card [service]="other"/> }</div></div></section>
} @else { <section class="section empty-state"><h1>Serviço não encontrado.</h1><p>Conheça todas as opções disponíveis para o seu carro.</p><a class="button primary" routerLink="/servicos">Ver serviços</a></section> }` })
export class ServiceDetail {
  readonly content = inject(Content);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly service = computed(() => this.content.data()?.services.find(service => service.slug === this.params()?.get('slug')));
  readonly related = computed(() => this.content.data()?.services.filter(service => service.slug !== this.service()?.slug).slice(0, 3) ?? []);
  private readonly title = inject(Title);
  constructor() { effect(() => this.title.setTitle(`${this.service()?.shortName ?? 'Serviço não encontrado'} | CarPlace Auto Care`)); }
}
