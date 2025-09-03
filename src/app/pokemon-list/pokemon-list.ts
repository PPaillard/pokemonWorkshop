import { Component } from '@angular/core';
import { Pokemon } from '../common/pokemon.interface';
import { PokemonService } from '../common/pokemon-service';

@Component({
  selector: 'app-pokemon-list',
  imports: [],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
})
export class PokemonList {
  pokemons!: Pokemon[];
  loading: boolean = true;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe({
      next: (pokemonList) => {
        this.pokemons = pokemonList;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert('Erreur 500, server KO');
        // il faudrait prévenir l'utilisateur que le back a provoqué une erreur.
        this.loading = false;
      },
    });
  }
}
