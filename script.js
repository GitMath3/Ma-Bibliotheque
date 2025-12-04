let books = [];

function loadBooks() {
    const saved = localStorage.getItem("myBooks");
    if (saved) {
        books = JSON.parse(saved);
    }
}
loadBooks();

function saveBooks() {
    localStorage.setItem("myBooks", JSON.stringify(books));
}

document.getElementById("addBtn").addEventListener("click", () => {
    const title = document.getElementById("titleInput").value.trim();
    const author = document.getElementById("authorInput").value.trim();
    const category = document.getElementById("categoryInput").value;

    if (title === "" || author === "") {
        alert("Merci de remplir les deux champs !");
        return;
    }

    books.push({ title, author, category });
    saveBooks();
    displayBooks(books);

    document.getElementById("titleInput").value = "";
    document.getElementById("authorInput").value = "";
});

function displayBooks(list) {
    const container = document.getElementById("booksList");
    container.innerHTML = "";

    list.forEach((book, index) => {

        const div = document.createElement("div");
        div.className = "book-item";

        const text = document.createElement("span");
        text.textContent = `${book.title} - ${book.author} (${book.category})`;

        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.className = "delete-button";

        delBtn.addEventListener("click", () => {
            books.splice(index, 1);
            saveBooks();
            displayBooks(books);
        });

        div.appendChild(text);
        div.appendChild(delBtn);
        container.appendChild(div);
    });
}

document.getElementById("searchInput").addEventListener("input", () => {
    const q = document.getElementById("searchInput").value.toLowerCase();

    const filtered = books.filter(book =>
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q)
    );

    displayBooks(filtered);
});

displayBooks(books);

