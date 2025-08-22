import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { PokemonComponent } from './app/pokemon/pokemon';

bootstrapApplication(PokemonComponent, {
  providers: [provideHttpClient()]
}).catch(err => console.error(err));

