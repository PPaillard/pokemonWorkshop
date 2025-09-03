import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Pokemon } from './pokemon.interface';
import { map, Observable } from 'rxjs';
import { ApiResponse } from './ApiResponse.interface';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private baseUrl = 'https://api.pokemontcg.io/v2';
  constructor(private http: HttpClient) {}

  getPokemons(): Observable<Pokemon[]> {
    return this.http
      .get<ApiResponse<Pokemon[]>>(`${this.baseUrl}/cards`)
      .pipe(map((apiResponse) => apiResponse.data));
  }
}
