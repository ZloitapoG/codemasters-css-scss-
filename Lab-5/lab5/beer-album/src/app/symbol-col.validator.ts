import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function createBeerCharValidator(maxLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) {
      return null;
    }

    const currentLength = value.length;
    return currentLength > maxLength ?
      { maxLengthWithSpaces: { requiredLength: maxLength } }
      : null;
  }
}
