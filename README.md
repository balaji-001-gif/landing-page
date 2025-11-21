# Modern POS & KDS Application

A comprehensive, modern Point of Sale (POS) and Kitchen Display System (KDS) application built with Next.js, Tailwind CSS, and TypeScript.

## 🚀 Features

- **POS Terminal**: 
  - Visual table management with status indicators (Available, Occupied, Reserved).
  - Category-based menu browsing with images.
  - Real-time order cart management.
- **Kitchen Display System (KDS)**: 
  - Real-time order board for kitchen staff.
  - Order status tracking (Pending -> Preparing -> Ready -> Served).
  - Visual cues for order timing and status.
- **Orders History**: 
  - View comprehensive order history.
  - Print Kitchen Order Tickets (KOT) for thermal printers.
- **Premium UI/UX**: 
  - Dark mode design with glassmorphism effects.
  - Responsive layout for tablets and desktop screens.
  - Smooth animations and transitions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data**: Local JSON store (No database server required for setup)

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/balaji-001-gif/landing-page.git
   cd landing-page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### Point of Sale (POS)
- Navigate to `/pos`.
- Select a table to start an order.
- Add items from the menu.
- Adjust quantities in the cart.
- Click "Send to Kitchen" to submit.

### Kitchen Display (KDS)
- Open `/kds` on a kitchen screen.
- Orders appear instantly.
- Tap "Start" to mark as preparing.
- Tap "Ready" when food is done.
- Tap "Mark Served" to clear from the board.

### Printing Tickets
- Go to `/orders`.
- Click the printer icon on any order.
- A print-optimized view will open for thermal printing.

## 📂 Project Structure

- `/app`: Next.js App Router pages and API routes.
- `/components`: Reusable UI components (POS, KDS, etc.).
- `/data`: `store.json` file for data persistence.
- `/lib`: Utility functions and database service.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
