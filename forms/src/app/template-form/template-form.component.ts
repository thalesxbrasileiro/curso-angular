import { Component, OnInit } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ConsultaCepService } from '../shared/services/consulta-cep.service';

@Component({
  selector: 'app-template-form',
  templateUrl: './template-form.component.html',
  styleUrls: ['./template-form.component.scss']
})
export class TemplateFormComponent implements OnInit {

  usuario: any = {
    nome: null,
    email: null
  }

  constructor(
    private http: HttpClient,
    private cepService: ConsultaCepService
  ) { }

  ngOnInit(): void {
  }

  onSubmit(formulario: NgForm) {
    console.log(formulario);

    // console.log(this.usuario);

    // Faz a requisição POST para enviar os dados do formulário para o servidor em formato JSON
    this.http.post('https://httpbin.org/post', JSON.stringify(formulario.value))
      .subscribe(dados => {
        console.log(dados);
        // Resetando o formulário após o envio dos dados
        formulario.form.reset();
      });
  }

  verificaValidTouched(campo: NgModel) {
    return campo.invalid && campo.touched;
  }

  aplicaCssErro(campo: NgModel) {
    return {
      'is-invalid': this.verificaValidTouched(campo)
    };
  }

  consultaCEP(cep: string, form: NgForm) {
    console.log(cep);
    
    //Nova variável "cep" somente com dígitos.
    cep = cep.replace(/\D/g, '');

    if (cep != null && cep != "") {
      this.cepService.consultaCEP(cep)?.subscribe(dados => this.populaFormulario(dados, form));
    }
  }

  populaFormulario(dados: any, formulario: NgForm) {
    /*formulario.setValue({              // Exige que todos os campos do formulário sejam preenchidos
      nome: formulario.value.nome,
      email: formulario.value.email,
      endereco: {
        cep: dados.cep,
        numero: '',
        complemento: dados.complemento,
        rua: dados.logradouro,
        bairro: dados.bairro,
        cidade: dados.localidade,
        estado: dados.uf
      }
    });*/

    formulario.form.patchValue({      // Atualiza apenas os campos especificados do formulário, sem exigir todos os campos preenchidos
      endereco: {
        cep: dados.cep,
        complemento: dados.complemento,
        rua: dados.logradouro,
        bairro: dados.bairro,
        cidade: dados.localidade,
        estado: dados.uf
      }
    });
  }

  resetaDadosFormulario(formulario: NgForm) {
    formulario.form.patchValue({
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