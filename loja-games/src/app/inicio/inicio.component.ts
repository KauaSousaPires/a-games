import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {

}

/* Centralizar o título principal */
h2 {
    text-align: center;
    margin: 40px 0;
    font-family: 'Roboto', sans-serif;
    text-transform: uppercase;
    letter-spacing: 2px;
}

/* O Card em si */
.example-card {
  max-width: 300px;
  margin-bottom: 20px;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

/* Efeito de flutuar ao passar o mouse */
.example-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
}

/* Padronizar o tamanho das imagens dos jogos */
.example-card img {
  height: 200px;
  object-fit: cover; /* Faz a imagem preencher o espaço sem distorcer */
}

/* Estilo do preço e botão */
mat-card-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px !important;
}

mat-card-actions p {
    font-weight: bold;
    color: #3f51b5; /* Cor do tema material primary */
    margin: 0;
}