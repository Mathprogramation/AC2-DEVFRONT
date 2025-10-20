import { Injectable } from '@angular/core';
export class Tarefa {
  id!: string;
  nome!: string;
  descricao!: string;
  data!: string;
  concluido: boolean = false;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefa: Tarefa[] = [];


  listar(): Tarefa[] {
    return this.tarefa
  }

  adicionar(tarefa: Tarefa): void {
    this.tarefa.push(tarefa);
  }

  remover(id: string): void {
    this.tarefa = this.tarefa.filter(t => t.id !== id);
  }

  marcarComoConcluido(id: string): void {
    const tarefa = this.tarefa.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluido = true;
    }
  }
}
