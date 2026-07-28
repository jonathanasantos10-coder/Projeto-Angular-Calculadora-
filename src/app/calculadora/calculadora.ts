import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrls: ['./calculadora.css']
})
export class Calculadora {
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;

  somar(){
    this.resultado = this.numero1 + this.numero2;
  }
  subtrair(){
    this.resultado = this.numero1 - this.numero2;
    
    }
    
    multiplicar(){
    
    this.resultado = this.numero1 * this.numero2;
    
    }
    
    dividir(){
    
    this.resultado = this.numero1 / this.numero2;
    
    }
}