import { Directive, ElementRef, inject, Renderer2} from '@angular/core';

// Идея хорошая, и реалищовано неплохо, но учитывая, что эта директива добавляется только для ссылок, хватило бы просто :hover. Но в принципе, для тестовых целей и так хорошо
@Directive({
  selector: '[appBackground]',
  standalone: true,
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()'
    }
})
export class BackgroundDirective {
  private elementRef: ElementRef = inject(ElementRef);
  private renderer: Renderer2 = inject(Renderer2);

 public onMouseEnter(): void {
  this._setColor('color-mix(in srgb, var(--mat-sys-primary) 5%, transparent)');
 }
 public onMouseLeave(): void {
  this._setColor('var(--mat-sys-background)');
 }
 private _setColor(val: string) : void {
  this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', val);
 }
}
