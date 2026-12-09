import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, NgForm, NgModel, Validators } from '@angular/forms';
import { DropdownService } from '../shared/services/dropdown.service';
import { EstadoBr } from '../shared/models/estado-br';

@Component({
  selector: 'app-data-form',
  templateUrl: './data-form.component.html',
  styleUrls: ['./data-form.component.scss']
})
export class DataFormComponent implements OnInit {

  formulario!: FormGroup;
  estados: EstadoBr[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private dropdownService: DropdownService
  ) { }

  ngOnInit(): void {

    this.dropdownService.getEstadoBr().subscribe(dados => {
      this.estados = dados.estados;
      console.log(dados.estados);
      
    });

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
      email: [null, [Validators.required, Validators.email]],
      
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

    if(this.formulario.valid) {
      this.http.post('https://httpbin.org/post', JSON.stringify(this.formulario.value))
      .subscribe(dados => {
        console.log(dados);
        // Resetando o formulário após o envio dos dados
        this.resetar();
      }, (error: any) => {
        alert(`Ocorreu um erro ao enviar o formulário: ${error.message}`);
      });
    } else {
      console.log('Formulário inválido');

      this.formulario.markAllAsTouched();                     // Método nativo do Angular para marcar todos os campos como tocados
      // this.verificaValidacoesFormulario(this.formulario);  // Método personalizado para marcar todos os campos como tocados
    }
  }

  verificaValidacoesFormulario(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(campo => {
      console.log(campo);
      
      const controle = formGroup.get(campo);
      
      if (controle instanceof FormGroup) {
        this.verificaValidacoesFormulario(controle);
      } else {
        controle?.markAsDirty();
      }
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

  consultaCEP() {
    let valor = this.formulario.get('endereco.cep')?.value;
    let form = this.formulario;

    console.log(valor);
    
    //Nova variável "cep" somente com dígitos.
    var cep = valor.replace(/\D/g, '');

    //Verifica se campo cep possui valor informado.
    if (cep != "") {

      //Expressão regular para validar o CEP.
      var validacep = /^[0-9]{8}$/;

      //Valida o formato do CEP.
      if (validacep.test(cep)) {

        this.resetaDadosFormulario();

        //Faz a chamada GET
        this.http.get(`https://viacep.com.br/ws/${cep}/json`)
          .subscribe(
            // dados => console.log(dados)
            dados => this.populaFormulario(dados)   // Quando a requisição dá certo
          );
      }
    }
  }

  populaFormulario(dados: any) {
    // this.formulario.get('endereco')?.setValue({        // Exige que todos os campos do formulário sejam preenchidos
    //   cep: dados.cep,
    //   numero: this.formulario.get('endereco.numero')?.value,
    //   complemento: dados.complemento,
    //   rua: dados.logradouro,
    //   bairro: dados.bairro,
    //   cidade: dados.localidade,
    //   estado: dados.uf
    // });

    this.formulario.patchValue({      // Atualiza apenas os campos especificados do formulário, sem exigir todos os campos preenchidos
      endereco: {
        cep: dados.cep,
        complemento: dados.complemento,
        rua: dados.logradouro,
        bairro: dados.bairro,
        cidade: dados.localidade,
        estado: dados.uf
      }
    });

    // this.formulario.get('nome')?.setValue('Thales');
  }
    
  resetaDadosFormulario() {
    this.formulario.patchValue({
      endereco: {
        complemento: null,
        rua: null,
        bairro: null,
        cidade: null,
        estado: null
      }
    });
  }

}
