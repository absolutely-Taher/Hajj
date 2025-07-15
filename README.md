# Hajj & Umrah Assistant

**Author:** Abdelrahman Mohamad

---

## Project Overview

Hajj Assistant is a B2B web platform designed to streamline the management of food, supplies, and logistics for Hajj and Umrah campaigns. The platform serves organizations such as campaigns, kitchens/food centers, suppliers, and charities, providing modern tools for operations, orders, inventory, real-time tracking, and seamless collaboration.

---

## Features

- **Role-based dashboards:** Separate interfaces for admins, campaigns, kitchens, suppliers, and charities.
- **Authentication:** Full user authentication flow (login, signup, password reset).
- **Order & Inventory Management:** Manage products, meals, surplus, and requests.
- **Real-time Notifications:** User feedback and alerts via toast notifications.
- **PDF Generation:** Generate and style invoices and reports.
- **RTL Support:** Full right-to-left (RTL) language support for Arabic users.
- **Responsive Design:** Mobile-friendly and accessible UI.

---

## Tech Stack & Major Libraries

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **React:** ^19.0.0
- **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/), [React Redux](https://react-redux.js.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), custom CSS, [next/font/google](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- **Icons:** [FontAwesome](https://fontawesome.com/)
- **Notifications:** [React Toastify](https://fkhadra.github.io/react-toastify/)
- **PDF Generation:** [@react-pdf/renderer](https://react-pdf.org/), [react-pdf](https://github.com/wojtekmaj/react-pdf), [@ag-media/react-pdf-table](https://www.npmjs.com/package/@ag-media/react-pdf-table), [pdfjs-dist](https://github.com/mozilla/pdf.js)
- **Charts:** [Recharts](https://recharts.org/)
- **Forms & Validation:** [Zod](https://zod.dev/)
- **Networking:** [Axios](https://axios-http.com/)
- **Socket Communication:** [socket.io-client](https://socket.io/)
- **Internationalization:** [i18n-iso-countries](https://www.npmjs.com/package/i18n-iso-countries)
- **Other UI:** [react-select](https://react-select.com/), [react-dropzone](https://react-dropzone.js.org/), [react-country-region-selector](https://www.npmjs.com/package/react-country-region-selector)
- **URL State Management:** [nuqs](https://github.com/47ng/nuqs) (with NuqsAdapter for Next.js App Router)

---

## Project Structure

```
/app
  |_ admin/           # Admin dashboard and pages
  |_ campaign/        # Campaign management
  |_ charity/         # Charity dashboard
  |_ kitchen/         # Kitchen/food center management
  |_ supplier/        # Supplier dashboard
  |_ login/, signup/, forgot-password/, reset-password/ # Auth flows
  |_ _components/     # Shared React components (Navbar, Footer, etc.)
  |_ _lib/            # Utilities, hooks, Redux store, API logic
  |_ policies/        # Legal/informational pages
  |_ globals.css      # Global and Tailwind CSS styles
  |_ layout.js        # App-wide layout, fonts, providers
  |_ page.js          # Main landing page
  |_ error.js, loading.js, not-found.js # Custom error/loading/404 pages
  |_ pdfInvoceStyle.js # PDF styling for invoices/reports
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

```bash
git clone https://github.com/AbdoMohamad768/hajj.git .
npm install
# or
yarn install
```

### Running the App

```bash
npm run dev
# or
yarn dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

---

## Customization & Configuration

- **Environment Variables:**  
  Set up your `.env.local` file for API endpoints, socket URLs, etc.
- **RTL Support:**  
  The app is RTL-first and supports Arabic out of the box.
- **PDF Fonts:**  
  Custom fonts (e.g., Tajawal) are registered for PDF generation.

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## License

This project is private and not licensed for public use.

---

Let me know if you want to add deployment instructions, API documentation, or any other section!
