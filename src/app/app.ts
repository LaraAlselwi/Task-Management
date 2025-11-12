/* 
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',

  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tasks');
}
*/

import { Component } from '@angular/core';

import { TaskList } from './components/task-list/task-list'; // Import the component
//import { AddTask } from './components/add-task/add-task'; // Import the component
@Component({
  selector: 'app-root',
  standalone: true, // Make sure this is true
  imports: [TaskList
    //, AddTask
  ], // Add them here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // ...
}
