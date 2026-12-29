import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { delay, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class VerificaEmailService {

  constructor(private http: HttpClient) { }

  verificarEmail(email: string) {
    return this.http.get('assets/dados/verificarEmail.json')
      .pipe(
        delay(2000), // Atraso de 2 segundos quando está verificando o email
        map((dados: any) => dados.emails.some(
          (item: any) => item.email === email)
        )
      );
  }
}
