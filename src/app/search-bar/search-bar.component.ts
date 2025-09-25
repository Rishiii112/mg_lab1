import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-bar">
      <input 
        type="text" 
        [(ngModel)]="query"
        (input)="onSearch()" />
      <button (click)="onSearch()">Search</button>
    </div>
  `
})
export class SearchBarComponent {
  query: string = '';

  @Output() search = new EventEmitter<string>(); 

  onSearch() {
    this.search.emit(this.query); 
  }
}
