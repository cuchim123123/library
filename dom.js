import { Book, Library } from "./script.js";

const lib = new Library();
    
const bookForm = document.querySelector(".book-form");
const addBookBtn = document.querySelector(".add-book");
addBookBtn.addEventListener("click", ()=>{
    bookForm.style.display = "grid";
})

bookForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    bookForm.style.display = "none";

    const title = bookForm.querySelector("#title").value;
    const author = bookForm.querySelector("#author").value;
    const pagesCount = bookForm.querySelector("#pagesCount").value;
    const isRead = bookForm.querySelector("#hasRead").checked;
    const book = new Book(title, author, pagesCount, isRead);
    lib.addBookToLibrary(book, document.querySelector("body"));
    displayBook(book, document.querySelector(".container"))
    bookForm.reset();
});


function displayBook(book, container){
    const bookDiv = document.createElement("div");
    bookDiv.textContent = `${book.title} by ${book.author}, ${book.pagesCount} pages, ${book.isRead ? "Read" : "Not read yet"}`
    container.append(bookDiv);

    const removeBook = document.createElement("button");
    removeBook.textContent = "REMOVE";
    removeBook.addEventListener("click", ()=>{
        bookDiv.remove();
    })
    bookDiv.append(removeBook);
}