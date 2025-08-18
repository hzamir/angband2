import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-social-link',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  template: `
    <a
      [href]="href"
      [attr.aria-label]="ariaLabel"
      target="_blank"
      rel="noopener"
      [innerHTML]="svgContent"
    ></a>
  `,
  styles: [
    `
    a {
      display: inline-flex;
      align-items: center;
    }
    a svg path {
      transition: fill 0.3s ease;
      fill: var(--gray-400);
    }
    a:hover svg path {
      fill: var(--gray-900);
    }
    `
  ]
})
export class SocialLinkComponent implements OnInit {
  @Input() href = '';
  @Input() ariaLabel = '';
  @Input() svgPath = '';

  svgContent: SafeHtml | string = '';

  constructor(private httpClient: HttpClient, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    if (this.svgPath) {
      this.httpClient.get(this.svgPath, { responseType: 'text' }).subscribe(svg => {
        this.svgContent = this.sanitizer.bypassSecurityTrustHtml(svg);
      });
    }
  }
}



