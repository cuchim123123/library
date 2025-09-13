
class Book {
    id = crypto.randomUUID();

    constructor(author, title, pagesCount, isRead = false){
        this.author = author;
        this.title = title;
        this.pagesCount = pagesCount;
        this.isRead = isRead;
    }


}

class Library {
    constructor(){
        this.books = [];
    }

    addBookToLibrary(book){
        this.books.push(book);
    }
}

export { Book, Library };