const myLibrary = [];

function Book(title, author, pagesCount, hasRead = false) {
  // the constructor...
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pagesCount = pagesCount;
    this.hasRead = hasRead;

}

Book.prototype.toggleRead = function(){
    this.hasRead = !this.hasRead;
}

function addBookToLibrary(title, author, pagesCount, hasRead = false) {
  // take params, create a book then store it in the array
    const book = new Book(title, author, pagesCount, hasRead);
    myLibrary.push(book);
    showBook(book);
    
}

function showBook(book) {
    const div = document.createElement("div");
    div.textContent = `
        Title: ${book.title},
        Author: ${book.author},
        pagesCount: ${book.pagesCount},
        ${book.hasRead ? "Read" : "Not read"}.`;
    document.body.append(div);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Remove";
    delBtn.addEventListener("click", () => {
        div.remove();
    });
    div.append(delBtn);

    const toggleReadBtn = document.createElement("button");
    toggleReadBtn.textContent = "Toggle read";
    toggleReadBtn.addEventListener("click", () => {
        book.toggleRead();
        div.textContent = `
            Title: ${book.title},
            Author: ${book.author},
            pagesCount: ${book.pagesCount},
            ${book.hasRead ? "Read" : "Not read"}.`;

        div.append(delBtn, toggleReadBtn);
    });
    div.append(toggleReadBtn);
}



const newBookBtn = document.querySelector(".add-book");
const bookForm = document.querySelector(".book-form");


newBookBtn.addEventListener("click", ()=>{
    bookForm.style.display = "grid";
});

bookForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pagesCount = document.querySelector("#pagesCount").value;
    const hasRead = document.querySelector("#hasRead").checked;

    addBookToLibrary(title, author, pagesCount, hasRead);
    bookForm.style.display = "none";
})


Book.prototype.toggleRead = function(){
    this.hasRead = !this.hasRead;
}