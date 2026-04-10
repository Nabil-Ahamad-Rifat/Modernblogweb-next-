# 🚀 Modern Engineering Blog Platform

A premium, production-ready blog application built with **Next.js (App Router)** and **Tailwind CSS**. Designed for high performance, excellent SEO, and a stunning user experience.

![Banner](https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200)

## ✨ Features

- **🌓 Dynamic Theme Support**: Seamless Light/Dark mode with persistence using `next-themes` logic.
- **📱 Responsive Design**: Mobile-first architecture with glassmorphism and modern UI components.
- **🔍 Advanced Filtering**: Functional search, category tabs, and sorting (Newest, Oldest, A-Z).
- **🛤️ Dynamic Routing**: Fully typed routes for blog posts, categories, and author details.
- **📄 Pagination**: URL-aware functional pagination for smooth navigation.
- **🛠️ Admin Dashboard**: Dedicated UI for managing content and tracking analytics.
- **📈 SEO Optimized**: Dynamic metadata generation for every page ensuring maximum search visibility.
- **⚡ Performance**: Optimized image loading via Next.js `Image` component and ISR ready API architecture.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Typography**: [Inter Font](https://fonts.google.com/specimen/Inter)
- **Data Fetching**: Typed Fetch API with ISR revalidation
- **Mock Data**: Custom enrichment layer over JSONPlaceholder

## 📂 Project Structure

```text
src/
├── app/              # Next.js App Router (Pages & API)
│   ├── blog/         # Blog Feed & Article Details
│   ├── category/     # Category Landers
│   ├── dashboard/    # Admin Control Panel
│   └── ...           # About, Contact, Error, Loading
├── component/        # React Components
│   ├── shared/       # Reusable UI (Navbar, Footer, Cards)
│   └── ...           
├── context/          # State Management (Theme Context)
├── data/             # Mock Data & Enrichment Logic
├── lib/              # API Utilities & Helper Functions
└── type/             # TypeScript Interfaces & Types
```

## 🚀 Getting Started

1. **Clone & Install**:
   ```bash
   git clone <repository-url>
   cd newsportal
   npm install
   ```

2. **Environment Setup**:
   Ensure you have the latest version of Node.js installed.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## 🧠 Design Philosophy

This project follows a **Modified Glassmorphism** aesthetic. We use high-impact gradients, subtle borders, and `backdrop-blur` effects to create a premium feel without sacrificing readability.

- **Primary Brand Color**: Indigo (`#6366f1`)
- **Accent Color**: Violet (`#8b5cf6`)
- **Interaction**: Micro-animations and `card-hover` effects for an active feel.

---

Built with ❤️ by **Antigravity AI** for **Nabil Ahmad Rifat**.
