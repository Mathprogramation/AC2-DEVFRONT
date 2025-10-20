import { Component } from '@angular/core';
import { TarefaService, Tarefa } from '../tarefa-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports:[FormsModule],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})

export class CadastrarTarefa {
  novaTarefa: Tarefa = {
    id: '',
    nome: '',
    descricao: '',
    data: '',
    concluido: false
  };
  router: any;

  constructor(private tarefaService: TarefaService) {}

  cadastrar(): void {
    if (!this.novaTarefa.nome.trim()) {
      alert('Por favor, preencha o nome da tarefa.');
      return;
    }

    // Gera um ID único simples
    this.novaTarefa.id = Date.now().toString();

    // Chama o método do service para adicionar a tarefa
    this.tarefaService.adicionar({ ...this.novaTarefa });

    // Limpa o formulário após o cadastro
    this.novaTarefa = {
      id: '',
      nome: '',
      descricao: '',
      data: '',
      concluido: false
    };

    this.router.navigate(['/Lista']);

    alert('Tarefa cadastrada com sucesso!');
  }
}


