const stars = document.querySelectorAll('.star');
const newBookBtn = document.querySelector("#new-book-button");
const dialog = document.querySelector("#book-dialog");
const cancelBtn = document.querySelector("#cancel-dialog");
const form = document.querySelector("#book-form");

const myLibrary = [];

stars.forEach(star => {
    star.addEventListener("click", () => {
        star.classList.toggle("filled");
    })
})

function Book(name, author, length, read){
    this.name = name;
    this.author = author;
    this.length = length;
    this.read = read;
    this.id = crypto.randomUUID();

    this.info = function(){
        if (read === 0){
            return (`${this.name} by ${this.author}, ${this.length} pages, not read yet`);
        } else {
            return (`${this.name} by ${this.author}, ${this.length} pages, read`);
        }
    }
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}

function addBookToLibrary(name, author, length, read){
    const myBook = new Book(name, author, length, read);
    myLibrary.push(myBook);
    renderLibrary();
}

function renderLibrary(){
    const projectList = document.querySelector(".project-list");
    if (!projectList) return;

    projectList.innerHTML = "";

    myLibrary.forEach((book) =>{
        const card = document.createElement("article");
        card.classList.add("project-card");

        const title = document.createElement("h3");
        title.textContent = book.name;

        const info = document.createElement("p");
        info.textContent = book.info();

        card.appendChild(title);
        card.appendChild(info);
        
        projectList.appendChild(card);
    })
}

cancel.addEventListener("click", () =>{
    dialog.close();
});

document.addEventListener("click", (e) => {
    if (!e.target.closest("#new-book-button")) return;
    document.querySelector("#book-dialog").showModal();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.querySelector("#book-title").value.trim();
    const author = document.querySelector("#book-author").value.trim();
    const pages = Number(document.querySelector("#book-pages").value);
    const read = Number(document.querySelector("#book-read").value);

    addBookToLibrary(title, author, pages, read);
    renderLibrary();

    form.reset();
    dialog.close();
});

addBookToLibrary('Moby Dick', 'Herman Melville', 635, 0);
addBookToLibrary('Dune', 'Frank Herbert', 412, 0);
addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, 1);
addBookToLibrary('1984', 'George Orwell', 182, 1);