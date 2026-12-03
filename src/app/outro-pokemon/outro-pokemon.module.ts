import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { OutroPokemonPage } from './outro-pokemon.page';
import { OutroPokemonPageRoutingModule } from './outro-pokemon-routing.module';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    SharedModule,
    OutroPokemonPageRoutingModule,
  ],
  declarations: [OutroPokemonPage],
})
export class OutroPokemonPageModule {}
