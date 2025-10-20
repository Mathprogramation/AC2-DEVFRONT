import { Component } from '@angular/core';
import { TarefaService, Tarefa } from '../tarefa-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listar-tarefas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-tarefas.html',
  styleUrl: './listar-tarefas.css'
})
export class ListarTarefas {
  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) {}

    ngOnInit(): void {
    this.atualizarLista();
  }

  atualizarLista(): void {
    this.tarefas = this.tarefaService.listar();
  }

  marcarComoConcluido(id: string): void {
    this.tarefaService.marcarComoConcluido(id);
    this.atualizarLista();
  }

  remover(id: string): void {
    this.tarefaService.remover(id);
    this.atualizarLista();
  }
}
