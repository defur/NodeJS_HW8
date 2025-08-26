// Part 1: Class Design

// Book class 
class Book {
  constructor(title, author, isbn, price, availability = true) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.price = price;
    this.availability = availability;
  }

  getInfo() {
    return `${this.title} by ${this.author}, Price: $${this.price}, Available: ${this.availability}`;
  }
}

// User class 
class User {
  constructor(name, email, userId) {
    this.name = name;
    this.email = email;
    this.userId = userId;
  }
}

// Cart class 
class Cart {
  constructor(user) {
    this.user = user; 
    this.books = [];        
  }

  // add a book to the cart
  addBook(book) {
    if (book.availability) {
      this.books.push(book);
      console.log(`${book.title} added to ${this.user.name}'s cart.`);
    } else {
      console.log(`${book.title} is not available.`);
    }
  }

  // remove a book from the cart by ISBN
  removeBook(isbn) {
    this.books = this.books.filter(book => book.isbn !== isbn);
    console.log(`Book with ISBN ${isbn} removed from ${this.user.name}'s cart.`);
  }

  //calculate total price of books in the cart
  calculateTotal() {
    return this.books.reduce((sum, book) => sum + book.price, 0);
  }
}

// Order class
class Order {
  constructor(user, books) {
    this.user = user;
    this.books = books;
    this.totalPrice = books.reduce((sum, book) => sum + book.price, 0);
    this.orderId = Math.floor(Math.random() * 10000);
  }

  // show order details
  getOrderDetails() {
    return `Order #${this.orderId} by ${this.user.name}, Total: $${this.totalPrice}, Books: ${this.books.map(b => b.title).join(", ")}`;
  }
}


// Part 2 and 3: Implementation and Demonstration

// create some books
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "111", 12.99, true);
const book2 = new Book("1984", "George Orwell", "222", 10.99, true);
const book3 = new Book("Sapiens", "Yuval Noah Harari", "333", 15.99, false); // not available

// create some users
const user1 = new User("Alice", "alice@example.com", 1);
const user2 = new User("Bob", "bob@example.com", 2);

// each user gets their own cart
const cart1 = new Cart(user1);
const cart2 = new Cart(user2);

// adding books to cart
cart1.addBook(book1); // available
cart1.addBook(book3); // not available
cart1.addBook(book2);

// remove a book from the cart
cart1.removeBook("111"); 

// calculate total price
console.log(`${user1.name}'s cart total: $${cart1.calculateTotal()}`);

// place an order
const order1 = new Order(user1, cart1.books);
console.log(order1.getOrderDetails());

// another user adds books
cart2.addBook(book2);
cart2.addBook(book1);
console.log(`${user2.name}'s cart total: $${cart2.calculateTotal()}`);

// place second order
const order2 = new Order(user2, cart2.books);
console.log(order2.getOrderDetails());


// Polymorphism Demonstration

// Subclasses of Book to represent different types of books
class FictionBook extends Book {
  constructor(title, author, isbn, price, availability) {
    super(title, author, isbn, price, availability);
    this.genre = "Fiction";
  }
}

class NonFictionBook extends Book {
  constructor(title, author, isbn, price, availability) {
    super(title, author, isbn, price, availability);
    this.genre = "Non-Fiction";
  }
}

// Create polymorphic books
const book4 = new FictionBook("Harry Potter", "J.K. Rowling", "444", 20.0, true);
const book5 = new NonFictionBook("Educated", "Tara Westover", "555", 18.0, true);

// Users add both fiction and non-fiction books
cart1.addBook(book4);
cart1.addBook(book5);

console.log(order1.getOrderDetails()); 
const order3 = new Order(user1, cart1.books);
console.log(order3.getOrderDetails());
