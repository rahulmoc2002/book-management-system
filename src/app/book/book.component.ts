import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { book } from '../models/book.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-book',
  imports: [FormsModule,NgFor],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent {
newtitle="";
newauthor="";
books: book[] = [];
ngOnInit(){
  if(localStorage.getItem("books")){
    this.books = JSON.parse(localStorage.getItem("books")!);
  }
}
addBook(){
  if(this.newtitle && this.newauthor){
    let newbook: book = {
      id: Date.now(),
      title: this.newtitle,
      author: this.newauthor
    }
    this.books.push(newbook);
    // localStorage.setItem(newbook.id.toString(), JSON.stringify(newbook));
    localStorage.setItem("books", JSON.stringify(this.books));
    this.newtitle = "";
    this.newauthor = "";
  }
}
deleteBook(book: book){
  this.books = this.books.filter(b => b.id !== book.id);
  localStorage.setItem("books", JSON.stringify(this.books));
}
}
