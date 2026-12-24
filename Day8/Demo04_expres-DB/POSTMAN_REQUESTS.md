# Postman Requests — Demo04_expres-DB

Base URL: `http://localhost:4000` (check `PORT` in `.env`)

Start server:
```bash
nodemon server.js
```

---

## 1. Get All Books
- **Method:** `GET`
- **URL:** `http://localhost:4000/books`
- **Response (`200 OK`):** Array of all book objects from the `books` table.

---

## 2. Get Book By ID
- **Method:** `GET`
- **URL:** `http://localhost:4000/books/1` *(replace `1` with any book `id`)*
- **Response (`200 OK`):**
  - If found: single book JSON object
  - If not found: `"Book Not Found"`

---

## 3. Add New Book
- **Method:** `POST`
- **URL:** `http://localhost:4000/books`
- **Body → raw → JSON:**
  ```json
  {
      "id": 10,
      "name": "The Subtle Art of Not Giving a F",
      "author": "Mark Manson",
      "subject": "Lessons",
      "price": 600
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
      "message": "Book Saved",
      "affectedRows": 1
  }
  ```

---

## 4. Update Book (Full Update)
- **Method:** `PUT`
- **URL:** `http://localhost:4000/books/10` *(replace `10` with the book `id`)*
- **Body → raw → JSON:**
  ```json
  {
      "name": "The Subtle Art of Not Giving a F",
      "author": "Mark Manson",
      "subject": "Self-Help",
      "price": 450
  }
  ```
- **Response (`200 OK`):** `"Book Updated"` (or `"Book Not Updated"` if `id` does not exist)

---

## 5. Change Book Price (Partial Update)
- **Method:** `PATCH`
- **URL:** `http://localhost:4000/books/10/changeprice/520` *(replace `10` with `id` and `520` with new price)*
- **Body:** None
- **Response (`200 OK`):** `"Book Price Updated"` (or `"Book Price Not Updated"` if `id` does not exist)


---

## 6. Delete Book
- **Method:** `DELETE`
- **URL:** `http://localhost:4000/books/10` *(replace `10` with the book `id` to delete)*
- **Body:** None
- **Response (`200 OK`):** `"Book Deleted"` (or `"Book Not Deleted"` if `id` does not exist)
