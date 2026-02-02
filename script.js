// const stars = document.querySelectorAll('.star');
const myLibrary = [];

// stars.forEach(star => {
//     star.addEventListener("click", () => {
//         star.classList.toggle("filled");
//     })
// })

function Book(name, author, length, read){
    this.name = name;
    this.author = author;
    this.length = length;
    this.read = read;
    this.id = crypto.randomUUID();

    this.info = function(){
        if (read === 0){
            return (`${this.name} by ${this.author}, ${this.length} pages, not read yet, ${this.id}`);
        } else {
            return (`${this.name} by ${this.author}, ${this.length} pages, read, ${this.id}`);
        }
    }
}

function addBookToLibrary(name, author, length, read){
    const myBook = new Book(name, author, length, read);
    myLibrary.push(myBook);
}

addBookToLibrary('Moby Dick', 'Herman Melville', 635, 0);
addBookToLibrary('Dune', 'Frank Herbert', 412, 1);

console.log(myLibrary);
console.log(myLibrary[0].info());