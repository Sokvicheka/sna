// ===== Data & LocalStorage =====
let books = [];
let borrowed = [];
let currentUser = "";
let currentRole = "";

// Load / Save Books
function saveBooks() { localStorage.setItem("books", JSON.stringify(books)); }
function loadBooks() { books = JSON.parse(localStorage.getItem("books")) || defaultBooks(); }
function defaultBooks() {
  return [
    {id:1, title:"Harry Potter", author:"J.K. Rowling", available:true},
    {id:2, title:"The Hobbit", author:"J.R.R. Tolkien", available:true},
    {id:3, title:"The Alchemist", author:"Paulo Coelho", available:false}
  ];
}

// Load / Save Borrowed
function saveBorrowed() {
  if(currentUser) localStorage.setItem(`borrowed_${currentUser}`, JSON.stringify(borrowed));
}
function loadBorrowed() {
  borrowed = JSON.parse(localStorage.getItem(`borrowed_${currentUser}`)) || [];
}

// ===== Login / Logout =====
function login(username, role, password){
  if(!username) return alert("Enter username");
  if(role==="admin" && password!=="1234") return alert("Wrong password");

  currentUser = username;
  currentRole = role;

  if(role==="user") loadBorrowed();

  localStorage.setItem("currentUser", username);
  localStorage.setItem("currentRole", role);
}

function logout(){
  if(currentRole==="user") saveBorrowed();
  saveBooks();

  currentUser = "";
  currentRole = "";
  borrowed = [];
  localStorage.removeItem("currentUser");
  localStorage.removeItem("currentRole");
}

// ===== Admin Functions =====
function addBook(title, author){
  if(!title || !author) return alert("Enter title and author");
  const newId = books.length ? books[books.length-1].id + 1 : 1;
  books.push({id:newId, title, author, available:true});
  saveBooks();
  alert(`Book "${title}" added.`);
}

function removeBook(id){
  books = books.filter(b=>b.id!==id);
  Object.keys(localStorage).forEach(k=>{
    if(k.startsWith("borrowed_")){
      let arr = JSON.parse(localStorage.getItem(k)) || [];
      arr = arr.filter(x=>x.id!==id);
      localStorage.setItem(k, JSON.stringify(arr));
    }
  });
  saveBooks();
}

// ===== User Functions =====
function borrowBook(id){
  const bi = books.findIndex(b=>b.id===id);
  if(bi===-1) return alert("Book not found");
  if(!books[bi].available) return alert("Not available");
  books[bi].available = false;
  borrowed.push({...books[bi]});
  saveBooks();
  saveBorrowed();
  alert(`Borrowed "${books[bi].title}"`);
}

function returnBook(id){
  borrowed = borrowed.filter(b=>b.id!==id);
  const bi = books.findIndex(b=>b.id===id);
  if(bi!==-1) books[bi].available = true;
  saveBooks();
  saveBorrowed();
  alert("Book returned");
}

// ===== Init =====
loadBooks();
