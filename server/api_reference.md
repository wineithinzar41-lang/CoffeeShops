# API Reference Document

This document lists all available API routes, request structures, expected responses, and client-side JavaScript `fetch` code samples.

> [!IMPORTANT]
> To ensure sessions work correctly, all client-side `fetch` requests **MUST** include `{ credentials: 'include' }` in their configuration. This instructs the browser to send and receive cookies (the `connect.sid` session cookie) during cross-origin/same-origin requests.

---

## 1. Authentication API (`/api/auth`)

### Admin Login
Authenticates an admin user and creates a secure session.

- **Route**: `POST /api/auth/login`
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "username": "admin",
    "password": "adminpassword123"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "message": "Login successful.",
    "user": {
      "username": "admin",
      "role": "admin"
    }
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'admin',
      password: 'adminpassword123'
    }),
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Login response:', data));
  ```

---

### Admin Logout
Destroys the current user session and clears the cookie.

- **Route**: `POST /api/auth/logout`
- **Response (200 OK)**:
  ```json
  {
    "message": "Logout successful."
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Logout response:', data));
  ```

---

### Check Auth Status
Returns current session authentication status.

- **Route**: `GET /api/auth/check`
- **Response (200 OK - Logged In)**:
  ```json
  {
    "authenticated": true,
    "username": "admin"
  }
  ```
- **Response (200 OK - Guest/Anonymous)**:
  ```json
  {
    "authenticated": false
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/auth/check', {
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Auth check status:', data));
  ```

---

## 2. Products API (`/api/products`)

### Get All Products
Retrieves list of all products in database sorted by category.

- **Route**: `GET /api/products`
- **Response (200 OK)**:
  ```json
  [
    {
      "_id": "6a3a04f947207c864cf1cdac",
      "name": "Cappuccino",
      "category": "coffee",
      "price": 12000,
      "image": "https://th.bing.com/...",
      "description": "Espresso with steamed milk foam",
      "createdAt": "2026-06-23T04:00:58.123Z",
      "updatedAt": "2026-06-23T04:00:58.123Z"
    }
  ]
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/products')
    .then(res => res.json())
    .then(data => console.log('Products:', data));
  ```

---

### Get Single Product
Retrieves details of a specific product by ID.

- **Route**: `GET /api/products/:id`
- **Response (200 OK)**:
  ```json
  {
    "_id": "6a3a04f947207c864cf1cdac",
    "name": "Cappuccino",
    "category": "coffee",
    "price": 12000,
    "image": "https://th.bing.com/...",
    "description": "Espresso with steamed milk foam"
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/products/6a3a04f947207c864cf1cdac')
    .then(res => res.json())
    .then(data => console.log('Product details:', data));
  ```

---

### Create Product (Admin Only)
Adds a new product to the database.

- **Route**: `POST /api/products`
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "name": "Special Hazelnut Latte",
    "category": "coffee",
    "price": 18500,
    "image": "https://images.unsplash.com/...",
    "description": "Premium espresso combined with hazelnut syrup and milk"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "_id": "6a3a060093e2f464fc8fafdc",
    "name": "Special Hazelnut Latte",
    "category": "coffee",
    "price": 18500,
    "image": "https://images.unsplash.com/...",
    "description": "Premium espresso combined with hazelnut syrup and milk",
    "createdAt": "2026-06-23T04:05:12.456Z"
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Special Hazelnut Latte',
      category: 'coffee',
      price: 18500,
      image: 'https://images.unsplash.com/...',
      description: 'Premium espresso combined with hazelnut syrup and milk'
    }),
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('New Product:', data));
  ```

---

### Update Product (Admin Only)
Modifies fields on an existing product.

- **Route**: `PUT /api/products/:id`
- **Request Body** (Send any fields to update):
  ```json
  {
    "price": 19000
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "_id": "6a3a060093e2f464fc8fafdc",
    "name": "Special Hazelnut Latte",
    "category": "coffee",
    "price": 19000,
    "image": "https://images.unsplash.com/...",
    "description": "Premium espresso combined with hazelnut syrup and milk"
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/products/6a3a060093e2f464fc8fafdc', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ price: 19000 }),
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Updated product:', data));
  ```

---

### Delete Product (Admin Only)
Deletes a product by ID.

- **Route**: `DELETE /api/products/:id`
- **Response (200 OK)**:
  ```json
  {
    "message": "Product deleted successfully."
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/products/6a3a060093e2f464fc8fafdc', {
    method: 'DELETE',
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Delete response:', data));
  ```

---

## 3. Orders API (`/api/orders`)

### Place Order (Anonymous / Guest)
Allows anyone to submit a checkout order. Total prices are calculated dynamically on the server based on the product IDs.

- **Route**: `POST /api/orders`
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "items": [
      { "product": "6a3a04f947207c864cf1cdac", "quantity": 2 }
    ],
    "customerDetails": {
      "name": "Guest Customer",
      "phone": "0977665544",
      "address": "Pyay Road, Yangon"
    }
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "message": "Order placed successfully.",
    "order": {
      "_id": "6a3a060093e2f464fc8fafdd",
      "sessionId": "b6L_kLw7sY2j9309_someSessionHash",
      "items": [
        { "product": "6a3a04f947207c864cf1cdac", "quantity": 2 }
      ],
      "totalPrice": 24000,
      "customerDetails": {
        "name": "Guest Customer",
        "phone": "0977665544",
        "address": "Pyay Road, Yangon"
      },
      "status": "Pending",
      "createdAt": "2026-06-23T04:05:15.123Z"
    }
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [
        { product: '6a3a04f947207c864cf1cdac', quantity: 2 }
      ],
      customerDetails: {
        name: 'Guest Customer',
        phone: '0977665544',
        address: 'Pyay Road, Yangon'
      }
    }),
    credentials: 'include' // Essential to link order to current browser session!
  })
  .then(res => res.json())
  .then(data => console.log('Order created:', data));
  ```

---

### Get My Orders (Session-based tracker)
Returns list of orders submitted in the current customer session context.

- **Route**: `GET /api/orders/my-orders`
- **Response (200 OK)**:
  ```json
  [
    {
      "_id": "6a3a060093e2f464fc8fafdd",
      "items": [
        {
          "product": {
            "_id": "6a3a04f947207c864cf1cdac",
            "name": "Cappuccino",
            "price": 12000,
            "category": "coffee"
          },
          "quantity": 2
        }
      ],
      "totalPrice": 24000,
      "customerDetails": {
        "name": "Guest Customer",
        "phone": "0977665544",
        "address": "Pyay Road, Yangon"
      },
      "status": "Pending",
      "createdAt": "2026-06-23T04:05:15.123Z"
    }
  ]
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/orders/my-orders', {
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('My orders:', data));
  ```

---

### View All Orders (Admin Only)
Admin-only overview list of all orders submitted by all customers.

- **Route**: `GET /api/orders`
- **Response (200 OK)**:
  ```json
  [
    {
      "_id": "6a3a060093e2f464fc8fafdd",
      "sessionId": "b6L_kLw7sY2j9309_someSessionHash",
      "items": [...],
      "totalPrice": 24000,
      "customerDetails": {...},
      "status": "Pending",
      "createdAt": "2026-06-23T04:05:15.123Z"
    }
  ]
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/orders', {
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('All system orders:', data));
  ```

---

### Update Order Status (Admin Only)
Admin status transition control.

- **Route**: `PATCH /api/orders/:id/status`
- **Request Body**:
  ```json
  {
    "status": "Preparing" 
  }
  ```
  *(Status must be one of: `Pending`, `Preparing`, `Delivered`, `Cancelled`)*
- **Response (200 OK)**:
  ```json
  {
    "message": "Order status updated successfully.",
    "order": {
      "_id": "6a3a060093e2f464fc8fafdd",
      "status": "Preparing"
    }
  }
  ```
- **Fetch Code**:
  ```javascript
  fetch('http://localhost:5000/api/orders/6a3a060093e2f464fc8fafdd/status', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Preparing' }),
    credentials: 'include'
  })
  .then(res => res.json())
  .then(data => console.log('Status updated response:', data));
  ```
