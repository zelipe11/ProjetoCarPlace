import { Routes, RouterLink } from '@angular/router';
import { Component } from '@angular/core';
import { Home } from './home';
import { Services, ServiceDetail } from './services';
import { About } from './about';
import { Gallery } from './gallery';
import { Contact } from './contact';
@Component({ selector: 'app-not-found', imports: [RouterLink], template: `<section class="section empty-state"><p class="eyebrow">PÁGINA NÃO ENCONTRADA</p><h1>Vamos voltar<br>ao caminho?</h1><p>Este endereço não está disponível.</p><a class="button primary" routerLink="/">Ir para o início</a></section>` })
class NotFound {}
export const routes: Routes = [
  { path: '', component: Home, title: 'CarPlace Auto Care | Seu carro merece esse cuidado' },
  { path: 'servicos', component: Services, title: 'Serviços | CarPlace Auto Care' },
  { path: 'servicos/:slug', component: ServiceDetail },
  { path: 'sobre', component: About, title: 'Sobre nós | CarPlace Auto Care' },
  { path: 'galeria', component: Gallery, title: 'Nossos trabalhos | CarPlace Auto Care' },
  { path: 'contato', component: Contact, title: 'Solicite um orçamento | CarPlace Auto Care' },
  { path: '**', component: NotFound, title: 'Página não encontrada | CarPlace' }
];
