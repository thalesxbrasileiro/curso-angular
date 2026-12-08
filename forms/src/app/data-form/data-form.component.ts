import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, NgModel, Validators } from '@angular/forms';

@Component({
  selector: 'app-data-form',
  templateUrl: './data-form.component.html',
  styleUrls: ['./data-form.component.scss']
})
export class DataFormComponent implements OnInit {

  formulario!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient
  ) { }

  ngOnInit(): void {

    // 1. Usando FormGroup e FormControl para criar o formulário   
    // this.formulario = new FormGroup({
    //   nome: new FormControl(null, [Validators.required, Validators.minLength(3)]),
    //   email: new FormControl(null, [Validators.required, Validators.email]),

    //   endereco: new FormGroup({
    //     cep: new FormControl(null, Validators.required),
    //     numero: new FormControl(null, Validators.required),
    //     complemento: new FormControl(null),
    //     rua: new FormControl(null, Validators.required),
    //     bairro: new FormControl(null, Validators.required),
    //     cidade: new FormControl(null, Validators.required),
    //     estado: new FormControl(null, Validators.required)
    //   })
    // });

    // 2. Usando FormBuilder para criar o formulário
    this.formulario = this.formBuilder.group({
      nome: [null, [Validators.required, Validators.minLength(3)]],
      email: [null, Validators.required],
      
      endereco: this.formBuilder.group({
        cep: [null, Validators.required],
        numero: [null, Validators.required],
        complemento: [null],
        rua: [null, Validators.required],
        bairro: [null, Validators.required],
        cidade: [null, Validators.required],
        estado: [null, Validators.required]
        // nome: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
        // email: [null, Validators.pattern('/^[a-z0-9.]+@[a-z0-9]+\.[a-z]+\.([a-z]+)?$/i')]
      })      
    });
    
  }

  onSubmit(): void {
    console.log(this.formulario);

    this.http.post('https://httpbin.org/post', JSON.stringify(this.formulario.value))
      .subscribe(dados => {
        console.log(dados);
        // Resetando o formulário após o envio dos dados
        this.resetar();
      }, (error: any) => {
        alert(`Ocorreu um erro ao enviar o formulário: ${error.message}`);
      });
  }

  resetar(): void {
    this.formulario.reset();
  }

  verificaValidTouched(campo: string) {
    return !this.formulario.get(campo)?.valid && this.formulario.get(campo)?.touched;
    // return !this.formulario.controls[campo]?.valid && this.formulario.controls[campo]?.touched;    // Outra forma de verificar
  }

  verificaEmailInvalido() {
    let campoEmail = this.formulario.get('email');

    if (campoEmail?.errors) {
      return campoEmail?.errors?.['email'] && campoEmail?.touched;
    }
  }
  
  aplicaCssErro(campo: string) {
    return {
      'is-invalid': this.verificaValidTouched(campo)
    };
  }

}
