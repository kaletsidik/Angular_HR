import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appStatusColor]'
})
export class StatusColorDirective implements OnInit {
  @Input('appStatusColor') status!: string;

  private statusColors: { [key: string]: string } = {
    'active': '#4caf50',
    'inactive': '#ff9800',
    'terminated': '#f44336',
    'applied': '#2196f3',
    'screening': '#ff9800',
    'interviewing': '#9c27b0',
    'offered': '#4caf50',
    'hired': '#4caf50',
    'rejected': '#f44336'
  };

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.applyStatusColor();
  }

  private applyStatusColor() {
    const color = this.statusColors[this.status] || '#757575';
    this.el.nativeElement.style.color = color;
    this.el.nativeElement.style.fontWeight = '500';
    this.el.nativeElement.style.textTransform = 'capitalize';
  }
}
