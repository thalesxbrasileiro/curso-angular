import { AbstractControl, FormArray } from "@angular/forms";

export class FormValidations {
  static requiredMinCheckbox(min = 1) {
    return (formArray: FormArray) => {
      
      const totalChecked = formArray.controls
        .filter(item => item.value === true).length;

      return totalChecked >= min ? null : { required: true };
    };
  }
}