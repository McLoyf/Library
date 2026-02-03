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
        return `${this.name} by ${this.author}, ${this.length} pages, ${this.read === 1 ? "read" : "not read yet"}`;
    }
}

Book.prototype.toggleRead = function () {
  this.read = this.read === 0 ? 1 : 0;
};


function addBookToLibrary(name, author, length, read){
    const myBook = new Book(name, author, length, read);
    myLibrary.push(myBook);
    renderLibrary();
}

function removeBookFromLibrary(bookID){
    const index = myLibrary.findIndex((b) => b.id === bookID);
    if (index !== -1) myLibrary.splice(index, 1);
}


function renderLibrary() {
  const projectList = document.querySelector(".project-list");
  if (!projectList) return;

  projectList.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("article");
    card.classList.add("project-card");
    card.dataset.id = book.id;

    if (book.read === 1) card.classList.add("read");

    const title = document.createElement("h3");
    title.textContent = book.name;

    const info = document.createElement("p");
    info.textContent = `${book.author} • ${book.length} pages`;

    const status = document.createElement("p");
    status.classList.add("read-status");
    status.textContent = book.read === 1 ? "Status: Read" : "Status: Not read";

    const actions = document.createElement("div");
    actions.classList.add("book-actions");

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.classList.add("toggle-read");
    toggleBtn.dataset.id = book.id;
    toggleBtn.textContent = book.read === 1 ? "Not Read" : "Read";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.classList.add("remove-book");
    removeBtn.dataset.id = book.id;
    removeBtn.textContent = "Remove";

    actions.appendChild(toggleBtn);
    actions.appendChild(removeBtn);

    card.appendChild(title);
    card.appendChild(info);
    card.appendChild(status);
    card.appendChild(actions);

    projectList.appendChild(card);
  });
}



cancel.addEventListener("click", () =>{
    dialog.close();
});

document.addEventListener("click", (e) => {
    if (!e.target.closest("#new-book-button")) return;
    document.querySelector("#book-dialog").showModal();
});

document.querySelector(".project-list").addEventListener("click", (e) => {
  const toggleBtn = e.target.closest(".toggle-read");
  if (toggleBtn) {
    const bookId = toggleBtn.dataset.id;
    const book = myLibrary.find((b) => b.id === bookId);
    if (!book) return;

    book.toggleRead();
    renderLibrary();
    return;
  }

  const removeBtn = e.target.closest(".remove-book");
  if (removeBtn) {
    const bookId = removeBtn.dataset.id;
    removeBookFromLibrary(bookId);
    renderLibrary();
  }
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