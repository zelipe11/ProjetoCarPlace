import { Component, input } from '@angular/core';
@Component({ selector: 'app-icon', template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
@switch (name()) {
@case ('sun') { <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/> }
@case ('shield') { <path d="m12 3 8 3v5c0 5-8 10-8 10S4 16 4 11V6z"/><path d="m8 12 3 3 5-6"/> }
@case ('phone') { <rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/> }
@case ('screen') { <rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 22h8m-4-4v4M6 8h5m-5 3h3m7-3h2m-2 3h2"/> }
@case ('layers') { <path d="m12 2 10 6-10 6L2 8zm-9 11 9 5 9-5M3 17l9 5 9-5"/> }
@case ('light') { <path d="M14 5c-12 0-12 14 0 14zM18 5l4-2m-4 6 4-1m-4 5h4m-4 4 4 2"/> }
@case ('pin') { <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/> }
@case ('clock') { <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/> }
@case ('check') { <path d="m5 12 4 4L19 6"/> }
@case ('chat') { <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5z"/><path d="M8 8c0 4 4 8 8 8l1-3-3-1-1 1-2-2 1-1-1-3z"/> }
@case ('menu') { <path d="M3 6h18M3 12h18M3 18h18"/> }
@case ('close') { <path d="m5 5 14 14M5 19 19 5"/> }
@case ('expand') { <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/> }
@case ('chevron') { <path d="m9 5 7 7-7 7"/> }
@case ('mail') { <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 5 9 8 9-8"/> }
}</svg>` })
export class Icon { readonly name = input('shield'); }
