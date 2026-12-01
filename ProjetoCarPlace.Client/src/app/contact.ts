import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Content } from './content';
import { Icon } from './icon';
@Component({ selector: 'app-contact', imports: [FormsModule, Icon], templateUrl: './contact.html' })
export class Contact {
  readonly content = inject(Content);
  readonly preparedUrl = signal('');
  readonly attempted = signal(false);
  model = { name: '', vehicle: '', service: '', message: '' };
  constructor() {
    const requested = inject(ActivatedRoute).snapshot.queryParamMap.get('servico');
    if (this.content.data()?.services.some(service => service.slug === requested)) this.model.service = requested!;
  }
  prepare(form: NgForm) {
    this.attempted.set(true);
    form.control.markAllAsTouched();
    if (!form.valid || this.model.name.trim().length < 2 || this.model.vehicle.trim().length < 2) return;
    const service = this.content.data()?.services.find(item => item.slug === this.model.service)?.name ?? 'Gostaria de orientação';
    this.preparedUrl.set(this.content.whatsapp(`Olá, CarPlace! Meu nome é ${this.model.name.trim()}.\nGostaria de um orçamento.\nVeículo: ${this.model.vehicle.trim()}\nServiço: ${service}${this.model.message.trim() ? '\nDetalhes: ' + this.model.message.trim() : ''}`));
  }
  invalidate() { this.preparedUrl.set(''); }
}
