
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import type { Componente } from '../../interfaces/interfaces';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private readonly http = inject(HttpClient);

  getMenuOpts(): Observable<Componente[]> {
    return this.http.get<Componente[]>('/assets/data/menu-opts.json');
  }

}
