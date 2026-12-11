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

}
