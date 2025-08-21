import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
  @Input() highlightColor = '#e3f2fd';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.highlightColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
    if (color) {
      this.el.nativeElement.style.transform = 'scale(1.02)';
      this.el.nativeElement.style.transition = 'all 0.3s ease';
      this.el.nativeElement.style.cursor = 'pointer';
    } else {
      this.el.nativeElement.style.transform = 'scale(1)';
    }
  }
}
