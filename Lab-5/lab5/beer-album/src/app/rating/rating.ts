import { Component, Input, CUSTOM_ELEMENTS_SCHEMA, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-rating',
  standalone: true,
  imports: [FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './rating.html',
  styleUrls: ['./rating.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Rating),
      multi: true
    }
  ]
})
export class Rating implements ControlValueAccessor {
  @Input() min: number = 0;
  @Input() max: number = 7;
  @Input() step: number = 1;
  @Input() readonly: boolean = false;
  @Input() set externalValue(value: number) {
    this.value = value || 0;
  }

  value: number = 0;
  disabled: boolean = false;

  private onChange: (value: number) => void = () => { };
  private onTouched: () => void = () => { };

  onRatingChange(event: CustomEvent) {
    if (!this.disabled) {
      this.value = event.detail;
      this.onChange(this.value);
      this.onTouched();
    }
  }

  writeValue(value: number): void {
    this.value = value || 0;
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}