import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from './content';
import { Icon } from './icon';
@Component({ selector: 'app-gallery', imports: [RouterLink, Icon], template: `
<section class="page-intro"><div class="container"><p class="eyebrow">REGISTROS DA CARPLACE</p><h1>Nosso trabalho.<br><em>Seu carro em destaque.</em></h1><p>Um olhar para os veículos que passam pelo nosso espaço. Selecione uma foto para ver de perto.</p></div></section>
<section class="section gallery-section"><div class="container gallery-grid">@for (photo of content.data()?.gallery; track photo.src; let index = $index) { <button class="gallery-item" (click)="open(index)" [attr.aria-label]="'Ampliar foto: ' + photo.caption"><img [src]="photo.src" [alt]="photo.alt" width="768" height="576" loading="lazy"><span class="gallery-overlay"><span><small>{{photo.label}}</small><strong>{{photo.caption}}</strong></span><app-icon name="expand"/></span></button> }</div></section>
<dialog #lightbox class="lightbox" aria-label="Galeria de fotos CarPlace" (click)="backdrop($event)" (keydown.arrowright)="move(1)" (keydown.arrowleft)="move(-1)" (close)="closed()"><button class="lightbox-close" aria-label="Fechar foto" (click)="close()"><app-icon name="close"/></button>@if (content.data()?.gallery?.[selected()]; as photo) { <img [src]="photo.src" [alt]="photo.alt"><div class="lightbox-footer"><button class="gallery-prev" aria-label="Foto anterior" (click)="move(-1)"><app-icon name="chevron"/></button><div aria-live="polite"><p>{{photo.caption}}</p><small>{{selected() + 1}} de {{content.data()?.gallery?.length}}</small></div><button aria-label="Próxima foto" (click)="move(1)"><app-icon name="chevron"/></button></div> }</dialog>
<section class="cta-band"><div class="container"><div><p class="eyebrow light">O PRÓXIMO PROJETO PODE SER O SEU</p><h2>Qual é a sua ideia?</h2></div><a class="button white" routerLink="/contato">Conte para a CarPlace</a></div></section>` })
export class Gallery {
  readonly content = inject(Content);
  readonly selected = signal(0);
  readonly lightbox = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');
  open(index: number) { this.selected.set(index); this.lightbox().nativeElement.showModal(); document.body.style.overflow = 'hidden'; }
  close() { this.lightbox().nativeElement.close(); }
  closed() { document.body.style.overflow = ''; }
  move(step: number) { const count = this.content.data()?.gallery.length ?? 1; this.selected.update(value => (value + step + count) % count); }
  backdrop(event: MouseEvent) { if (event.target === this.lightbox().nativeElement) this.close(); }
  ngOnDestroy() { this.closed(); }
}
