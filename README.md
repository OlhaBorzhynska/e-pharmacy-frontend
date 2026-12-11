# 💊 E-Pharmacy

<p align="center">
  <img src="public/images/e-pharmacy-og.png" alt="E-Pharmacy" width="80%">
</p>

---

## 💊 About the Project

🌐 Live Page: [View Project](https://e-pharmacy-frontend-psi.vercel.app/).

**E-Pharmacy** is a full-stack online pharmacy application that allows users to browse medicines, explore pharmacy stores, read customer reviews, and conveniently purchase products online.

The application provides a user-friendly shopping experience with product filtering, detailed product information, shopping cart management, and a checkout process.

Registered users can manage their shopping carts, enter delivery information, select a payment method, and place orders.

The project was developed as a personal portfolio project to demonstrate full-stack development skills, including building REST APIs, database integration, authentication, global state management, and responsive user interfaces.

---

## ✨ Features

**🔐 Authentication**

<p>
  <img src="public/images/preview/auth-preview.webp" alt="Authentication" width="60%">
</p>

- User registration and login.
- Form validation using React Hook Form and Yup.
- Password visibility toggle.
- JWT-based authentication.
- Secure password hashing with bcrypt.
- Retrieve current user information.
- User logout.
- Persistent authentication using access tokens.
- Automatic authentication state initialization.
- Protected pages and user-specific functionality.
- Toast notifications for success and error feedback.
- Authentication modals when unauthenticated users attempt to add products to the cart.

---

**🏠 Home Page**

<p>
  <img src="public/images/preview/home-page-preview.webp" alt="Home Page" width="60%">
</p>

- Responsive hero section.
- Promotional sections highlighting pharmacy services.
- Display nearby pharmacy stores.
- Pharmacy information, including addresses, phone numbers, and ratings.
- Google Maps integration for store locations.
- Customer reviews section.
- Responsive layouts for different screen sizes.
- Navigation to the medicine catalog and pharmacy stores.

---

**🏥 Medicine Stores**

<p>
  <img src="public/images/preview/medicine-stores-preview.webp" alt="Medicine Stores" width="60%">
</p>

- Display pharmacy stores fetched from the backend.
- Retrieve nearby stores with configurable result limits.
- Show pharmacy names, addresses, phone numbers, ratings, and working hours.
- Display store opening and closing information.
- Open pharmacy locations in Google Maps.
- Responsive grid layout.

---

**💊 Medicine Catalog**

<p>   <img src="public/images/preview/medicine-page-preview.webp" alt="Medicine Catalog" width="60%"> </p>

- Display medicines fetched from the backend.
- Browse products across different categories.
- Filter products by category.
- Server-side pagination.
- Configurable product limits depending on screen size.
- Navigate between catalog pages.
- Display product images, names, brands, and prices.
- Add products to the shopping cart.
- Prompt unauthenticated users to log in before adding products to the cart.
- Display loading, error, and empty states.

---

**📦 Product Details**

<p>   <img src="public/images/preview/product-details-preview.webp" alt="Product Details" width="60%"> </p>

- Display detailed product information.
- Show product images, names, brands, prices, and descriptions.
- Product description and reviews tabs.
- Display customer reviews and ratings.
- Add products to the shopping cart.
- Handle loading and error states.

---

**🛒 Shopping Cart**

<p>   <img src="public/images/preview/cart-preview.webp" alt="Shopping Cart" width="60%"> </p>

- Display products added to the user's cart.
- Retrieve cart data from the backend.
- Update product quantities.
- Remove products from the cart.
- Display product images, names, brands, prices, and quantities.
- Calculate order totals.
- Display the number of cart items in the header.
- Show an empty cart message when no products are available.
- Display inline loading indicators during asynchronous cart operations.
- Synchronize cart data with the backend.

---

**📝 Checkout**

<p>   <img src="public/images/preview/checkout-preview.webp" alt="Checkout" width="60%"> </p>

- Shipping information form.
- Collect customer name, email, phone number, and delivery address.
- Form validation.
- Payment method selection:
  - Cash On Delivery.
  - Bank.
- Display order details and total price.
- Submit orders to the backend.
- Clear the shopping cart after successful checkout.
- Display success and error notifications.

---

**⭐ Customer Reviews**

<p>   <img src="public/images/preview/reviews-preview.webp" alt="Customer Reviews" width="60%"> </p>

- Fetch customer reviews from the backend.
- Display customer feedback and ratings.
- Responsive review cards.
- Hover effects on interactive elements.

---

**🎨 Interface and User Experience**

- Responsive design for mobile, tablet, and desktop devices.
- Mobile-first development approach.
- Reusable React components.
- CSS Modules for component-scoped styling.
- Consistent typography and color palette.
- Custom SVG sprite for interface icons.
- Responsive navigation menu.
- Authentication modals.
- Toast notifications.
- Inline loading indicators for asynchronous actions.
- Dedicated loading, error, and empty states.
- Hover and focus states for interactive elements.
- Optimized image rendering with Next.js Image.

---

**🔌 Backend Integration**

The application uses a custom [REST API](https://e-pharmacy-backend-kml7.onrender.com) built with Node.js, Express.js, TypeScript, and MongoDB.

The backend handles:

- User registration and login.
- JWT authentication.
- Password hashing and validation.
- Retrieving authenticated user information.
- User logout.
- Fetching medicines.
- Filtering medicines by category.
- Retrieving product details.
- Fetching product reviews.
- Retrieving nearby pharmacy stores.
- Fetching customer reviews.
- Creating and managing shopping carts.
- Updating product quantities in the cart.
- Removing products from the cart.
- Order checkout.
- Processing payment method selection.
- Clearing the cart after successful checkout.

MongoDB is used to store application data, while Mongoose provides schema modeling and database operations.

Axios is used for HTTP requests and API integration, with interceptors for attaching authentication tokens.

---

**🛠 Tech Stack**

[![My Skills](https://skillicons.dev/icons?i=js,html,css,git,github,figma,mongodb,nextjs,nodejs,npm,postman,ts,vercel,vscode&theme=light)](https://skillicons.dev)

| Component              | Technology / Library            |
| :--------------------- | :------------------------------ |
| **Frontend**           | Next.js 16, React, TypeScript   |
| **Routing**            | Next.js App Router              |
| **Styling**            | CSS Modules, modern-normalize   |
| **Forms**              | React Hook Form, Yup            |
| **State Management**   | Redux Toolkit                   |
| **HTTP**               | Axios, REST API                 |
| **Backend**            | Node.js, Express.js, TypeScript |
| **Database**           | MongoDB, Mongoose               |
| **Authentication**     | JWT, bcrypt                     |
| **Validation**         | Joi, Celebrate                  |
| **Image Optimization** | Next.js Image                   |
| **Notifications**      | React Hot Toast                 |
| **Maps Integration**   | Google Maps                     |
| **Version Control**    | Git, GitHub                     |
| **Code Quality**       | ESLint, Prettier                |
| **Deployment**         | Vercel / Render                 |

---

**📱 Responsive Design**

The application is designed to provide a consistent user experience across different screen sizes:

- 📱 Mobile: from 320px, with adaptive layouts from 375px.
- 📱 Tablet: from 768px.
- 💻 Desktop: from 1440px.

The interface follows a mobile-first approach and adapts its layout, navigation, product grids, and content to different viewport sizes.

---

**🎯 Project Highlights**

- 💊 Full-stack online pharmacy application.
- 🔐 JWT-based authentication.
- 🔒 Secure password hashing with bcrypt.
- 🔄 Global state management with Redux Toolkit.
- 🛍 Shopping cart with backend synchronization.
- 📦 Complete shopping cart management workflow.
- 📝 Checkout form with validation.
- 💳 Multiple payment method options.
- 🔎 Product catalog with category filtering.
- 📄 Server-side pagination.
- 🏥 Nearby pharmacy store discovery.
- 🗺 Google Maps integration.
- ⭐ Customer reviews and product ratings.
- 🔌 Custom REST API built with Node.js and Express.
- 🗄 MongoDB database integration.
- ⚡ TypeScript across frontend and backend.
- 📱 Responsive mobile-first interface.
- 🧩 Reusable component-based architecture.
- ⏳ Loading, error, and empty states.
- 🚀 Frontend and backend deployment.

---

**🚀 Installation and Running**

1. Clone the repository

```bash
git clone https://github.com/OlhaBorzhynska/e-pharmacy-frontend.git
```

2. Navigate to the project folder

```bash
cd e-pharmacy-frontend
```

3. Install dependencies

```bash
npm install
```

4. Configure environment variables

Create a .env.local file in the project root and add your backend API URL:

```bash
NEXT_PUBLIC_API_URL=YOUR_BACKEND_API_URL
```

5. Run the project in development mode

```bash
npm run dev
```

6. Open the application in your browser

```bash
http://localhost:3000
```

---

**👩‍💻 Author**

**Olha Borzhynska** — Junior Full-Stack Developer

GitHub: https://github.com/OlhaBorzhynska

LinkedIn: https://www.linkedin.com/in/olha-borzhynska

Email: mykytlo@gmail.com
