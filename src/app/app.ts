import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTodo = '';
  todos: Todo[] = [];

  constructor() {
    const saved = localStorage.getItem('todos');
    if (saved) {
      this.todos = JSON.parse(saved);
    }
  }

  addTodo() {
    if (this.newTodo.trim() === '') return;

    this.todos.push({
      text: this.newTodo,
      completed: false
    });

    this.newTodo = '';
    this.save();
  }

  toggleTodo(todo: Todo) {
    todo.completed = !todo.completed;
    this.save();
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.save();
  }

  save() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
}
