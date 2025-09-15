import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  idade = 30;

  getAnoNascimento(): number {
    const anoAtual = new Date().getFullYear();
    return anoAtual - (this.idade || 0);
  }
}
