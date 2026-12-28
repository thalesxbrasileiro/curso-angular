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

  static cepValidator(control: AbstractControl) {
    const cep = control.value;
    
    if (cep && cep !== '') {
      var validacep = /^[0-9]{8}$/;

      return validacep.test(cep) ? null : { cepInvalido: true };
    }
    return null;
  }

  static equalsTo(otherField: string) {
    const validator = (formControl: AbstractControl) => {
      if (otherField == null) {
        throw new Error('É necessário informar um campo.');
      }

      if (!formControl.root || !formControl.root.get(otherField)) {
        return null;
      }

      const field = formControl.root.get(otherField);

      if (!field) {
        throw new Error('O campo informado não existe no formulário.');
      }

      if (field.value !== formControl.value) {
        return { equalsTo: otherField };
      }

      return null;
    };

    return validator;
  }

}