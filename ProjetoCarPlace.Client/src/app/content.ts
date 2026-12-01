import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
export interface Service {
  slug: string; name: string; shortName: string; category: string; icon: string;
  image: string; alt: string; summary: string; description: string; benefits: string[]; note: string;
}
export interface GalleryImage { src: string; alt: string; caption: string; label: string; }
export interface SiteContent {
  business: { name: string; phone: string; whatsapp: string; email: string; address: string; city: string; postalCode: string; hours: string; saturday: string; mapsUrl: string; };
  services: Service[]; gallery: GalleryImage[];
}
@Injectable({ providedIn: 'root' })
export class Content {
  private readonly http = inject(HttpClient);
  readonly data = signal<SiteContent | null>(null);
  readonly failed = signal(false);
  constructor() { this.load(); }
  load() {
    this.failed.set(false);
    const source = environment.staticSite ? 'data/site.json' : '/api/site';
    this.http.get<SiteContent>(source).subscribe({ next: data => this.data.set(data), error: () => this.failed.set(true) });
  }
  whatsapp(message = 'Olá! Gostaria de saber mais sobre os serviços da CarPlace.') {
    return `https://wa.me/${this.data()?.business.whatsapp ?? '551143182661'}?text=${encodeURIComponent(message)}`;
  }
}
