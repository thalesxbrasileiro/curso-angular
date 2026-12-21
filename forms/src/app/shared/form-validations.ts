import { AbstractControl, FormArray } from "@angular/forms";

export class FormValidations {
  static requiredMinCheckbox(min = 1) {
    return (control: AbstractControl) => {
      if (!(control instanceof FormArray)) {
        throw new Error('O validador requer um FormArray.');
      }

      const totalChecked = control.controls
        .filter(item => item.value === true).length;

      return totalChecked >= min ? null : { required: true };
    };
  }
}