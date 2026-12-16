import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EstadoBr } from '../models/estado-br';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DropdownService {

  constructor(private http: HttpClient) { }

  getEstadoBr() {
    return this.http
      .get<{ estados: EstadoBr[] }>('assets/dados/estados-br.json')
      .pipe(map(resposta => resposta.estados));
  }

  getCargos() {
    return [
      { nome: 'Dev', nivel: 'Júnior', desc: 'Dev Jr' },
      { nome: 'Dev', nivel: 'Pleno', desc: 'Dev Pl' },
      { nome: 'Dev', nivel: 'Sênior', desc: 'Dev Sr' }
    ]
  }

  getTecnologias() {
    return [
      { nome: 'java', desc: 'Java' },
      { nome: 'javascript', desc: 'JavaScript' },
      { nome: 'python', desc: 'Python' },
      { nome: 'csharp', desc: 'C#' }
    ];
  }

  getNewsletter() {
    return [
      { nome: 's', desc: 'Sim' },
      { nome: 'n', desc: 'Não' }
    ];
  }

}
