import { AbstractControl, FormArray } from "@angular/forms";

export class FormValidations {
  static requiredMinCheckbox(min = 1) {
    return (formArray: AbstractControl) => {
      if (!(formArray instanceof FormArray)) {
        throw new Error('O validador requer um FormArray.');
      }

      const totalChecked = formArray.controls
        .filter(control => control.value === true).length;

      return totalChecked >= min ? null : { required: true };
    };
  }
}