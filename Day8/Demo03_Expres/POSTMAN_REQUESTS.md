# Postman Requests — Demo03_Expres

Base URL: `http://localhost:4000` (check `PORT` in `.env`)

Start server:
```bash
nodemon server.js
```

---

## 1. Welcome Route
- **Method:** `GET`
- **URL:** `http://localhost:4000/`
- **Response (`200 OK`):**
  ```text
  Hello from get/ api using express
  ```

---

## 2. Greet Route
- **Method:** `GET`
- **URL:** `http://localhost:4000/greet`
- **Response (`200 OK`):**
  ```text
  Good morning Bro !!
  ```

---

## 3. Get Product
- **Method:** `GET`
- **URL:** `http://localhost:4000/product`
- **Response (`200 OK`):**
  ```json
  {
      "id": 1,
      "name": "iphone 20",
      "price": 150000
  }
  ```

---

## 4. Save Product
- **Method:** `POST`
- **URL:** `http://localhost:4000/product`
- **Body → raw → JSON:**
  ```json
  {
      "id": 2,
      "name": "MacBook Pro",
      "price": 180000
  }
  ```
- **Response (`200 OK`):**
  ```text
  Product Saved
  ```

