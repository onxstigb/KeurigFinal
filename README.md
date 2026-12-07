# Keurig Coffee Makers E-Commerce Website

## Project Description

This project is an e-commerce website inspired by the official Keurig website, developed for N315. The website focuses on recreating the coffee maker shopping experience through a responsive interface, product catalog, shopping cart, and user authentication.

The project uses Firebase Authentication to allow users to create accounts, sign in, and sign out. Product information is stored locally in JSON, while shopping cart information is managed using browser local storage.

The goal of this project was to create a functional shopping experience while practicing JavaScript, SCSS, Firebase, and MVC architecture.

## Technologies Used

- HTML5
- JavaScript
- SCSS
- Vite
- Firebase Authentication
- JSON
- Local Storage
- Font Awesome

## Features

### Home Page
- Displays a catalog of 10 coffee makers.
- Includes product images, names, and pricing.
- Provides Buy Now buttons to add products to the shopping cart.
- Includes navigation, search, and product filtering interface elements.
- Features an account panel for user authentication.

### User Authentication
- Users can create an account with an email and password.
- Existing users can sign in.
- Authenticated users can sign out.
- Firebase Authentication manages user accounts and authentication.

### Shopping Cart
- Displays products added from the home page.
- Shows product quantities and pricing.
- Allows users to increase or decrease product quantities.
- Allows users to remove individual products.
- Includes a Remove All option.
- Automatically updates the cart count.
- Displays an order summary with subtotal, savings, and shipping information.
- Saves cart information using local storage.

### Responsive Design
- Uses SCSS to style the website.
- Includes responsive layouts for desktop, tablet, and mobile screen sizes.

## Project Structure

```text
KeurigFinal/
│
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   ├── data/
│   │   └── products.json
│   │
│   ├── lib/
│   │   └── firebase.js
│   │
│   ├── model/
│   │   ├── model.js
│   │   └── cart.js
│   │
│   ├── pages/
│   │   ├── home.js
│   │   ├── login.js
│   │   ├── signup.js
│   │   └── cart.js
│   │
│   ├── scss/
│   │   ├── styles.scss
│   │   ├── home.scss
│   │   ├── login.scss
│   │   ├── account.scss
│   │   ├── cart.scss
│   │   ├── nav.scss
│   │   ├── structure.scss
│   │   └── footer.scss
│   │
│   └── main.js
│
├── index.html
├── package.json
└── README.md
```

## Running the Project Locally

1. Clone the repository.
2. Open the project folder in your code editor.
3. Install the project dependencies:

```bash
npm install
```

4. Configure Firebase Authentication and provide the required Firebase environment variables in a `.env` file.
5. Start the Vite development server:

```bash
npm run dev
```

6. Open the local development URL provided by Vite.

## Live Website

**Web4 Deployment:** https://in-info-web4.luddy.indianapolis.iu.edu/~obrookin/KeurigFinal/#home

**GitHub Repository:** https://github.com/onxstigb/KeurigFinal

## Project Information

Developed for N315 - Advanced Front-end Development

