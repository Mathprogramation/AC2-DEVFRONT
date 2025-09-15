import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog-component',
  imports: [FormsModule],
  templateUrl: './blog-component.html',
  styleUrl: './blog-component.css'
})

export class BlogComponent {

  posts: any[] = [
    {Titulo: 'Academia', autor: 'Matheus', data:'01-08-2025', conteudo:"Estou gostando de treinar, peguei 15kgs no supino", curtidas:0, comentarios:[]},
    {Titulo: 'Faculdade', autor: 'Daniel', data:'20-08-2024', conteudo:"Estou estou na facens", curtidas:0, comentarios:[]},
    {Titulo: 'Trabalho', autor: 'João', data:'04-05-2023', conteudo:"peguei a mulher do chefe e fui demitido no dia seguinte", curtidas:0, comentarios:[]}
  ];

    curtir(post: any) {
    if (!post.curtido) {
      post.curtidas++;     
      post.curtido = true;  
    } else {
      post.curtidas--;      
      post.curtido = false; 
    }
  }

  comentar(posts: any) {
    if (posts.novoComentario && posts.novoComentario.trim() !== '') {
      posts.comentarios.push(posts.novoComentario);
      posts.novoComentario = '';
    }
  }
}
