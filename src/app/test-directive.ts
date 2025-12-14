import { Directive, ElementRef, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appTestDirective]',
  standalone: true
})
export class TestDirective {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  constructor() {
    this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid blue');
    this.renderer.setStyle(this.el.nativeElement, 'padding', '10px');
  }
}
