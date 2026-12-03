import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { search, shuffle } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  standalone: false,
})
export class TabsPage {
  constructor() {
    addIcons({ search, shuffle });
  }
}
