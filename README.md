# API Hunter

## 📝 Project Definition

**Title:** API Hunter  

### 💡 Objective
API Hunter is a **React.js + Redux-based application** that allows users to explore and test different APIs.  
Users can make **GET and POST requests** using both **fetch()** and **axios**.

The application also connects to a **JSON Server** which acts as a **mock backend**. Redux is used to manage the API state globally including **loading, success, error, and response data**.

This project simulates a **real-world API integration workflow used in modern frontend applications**.

---

# 🧩 Project Flow

## 🔗 Step 1: API Input (React Component)
A form component is created in React to allow users to:

- Enter an **API endpoint**
- Select the **request method (GET / POST)**

---

## 📬 Step 2: Redux Store Setup
A Redux store is configured to manage API-related state globally.

The state includes:

- **loading** → Boolean value while the API request is in progress  
- **data** → Stores the API response data  
- **error** → Stores any error messages from the request  

---

## ⚡ Step 3: API Calling with `fetch()`
An action is dispatched that uses **fetch()** to call the API.

Steps:
1. Dispatch loading state
2. Send API request using `fetch()`
3. Store response data in Redux
4. Handle errors if the request fails

---

## ⚡ Step 4: API Calling with `axios`
Another Redux action is created using **axios**.

Steps:
1. Dispatch loading state
2. Send API request using `axios`
3. Store response in Redux
4. Compare results with the fetch implementation

---

## 🗂 Step 5: JSON Server Integration (Mock Backend)

A **local JSON Server** is used to simulate a backend.

Example datasets include:
- Users
- Posts

From the React UI, users can:

- **GET data** (retrieve users or posts)
- **POST data** (add new users)

All responses automatically update the **Redux state**.

---

## ✅ Step 6: Final API Summary (React UI)

The application displays the following information:

- **API Endpoint used**
- **Request Method**
- **Response Status**
  - Loading
  - Success
  - Error
- **Response Data** formatted as JSON or displayed in a UI card/table

---

# 💡 Example Output

### Form Input

## GET


![GET](<Screenshot 2026-03-23 101110.png>)

## POST


![post](image.png)

