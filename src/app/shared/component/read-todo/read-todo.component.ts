import { Component,  OnInit  } from '@angular/core';
import { Itodo } from '../../model/todo';
import { todoData } from '../../const/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-read-todo',
  templateUrl: './read-todo.component.html',
  styleUrls: ['./read-todo.component.scss']
})
export class ReadTodoComponent implements OnInit {
  

  constructor(private _snackBar : MatSnackBar) { }

  ngOnInit(): void {
  }

  

  todoArr : Array<Itodo> = todoData

   trackById(index : number, todo : Itodo){
    return todo.todoId
  }

  

}
