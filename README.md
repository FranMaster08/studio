# AnguSales - Next.js Admin Dashboard

This is a comprehensive admin dashboard built with Next.js, based on the detailed "AnguSales" application proposal. While the original request specified Angular, this project implements the same features, API contract, and UI/UX guidelines using a modern Next.js stack.

## Features

- **Modern Tech Stack**: Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS.
- **Component-Based UI**: Built with Radix UI and styled with `shadcn/ui`.
- **Full Authentication**: JWT-based authentication flow (Login, Logout, Session persistence) with protected routes.
- **Role-Based Access Control**: UI and routes adapt based on user roles (`admin` vs. `user`).
- **Complete CRUD Operations**: A full-featured module for "Users" management, serving as a template for other resources.
- **Advanced Data Tables**: Server-side sorting, filtering, and pagination for all data lists.
- **Robust Form Handling**: Reactive forms with `react-hook-form` and `zod` for validation.
- **Global API Layer**: Centralized API handling with interceptor-like logic for auth headers and error management.
- **AI-Powered Insights**: A dedicated page to leverage GenAI for summarizing customer reviews.
- **Responsive Design**: A beautiful, responsive layout that works on all screen sizes.
- **Theming**: Customizable theme using CSS variables.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm

### 1. Set up Environment Variables

Create a file named `.env.local` in the root of the project and add the following environment variable. This URL should point to your backend API.

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

For production, you would typically set `NEXT_PUBLIC_API_BASE_URL` to your production API endpoint (e.g., `https://api.nara.example.com`) in your hosting provider's environment variable settings.

### 2. Install Dependencies

Install the project dependencies using your preferred package manager:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run the Development Server

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Project Structure

The project follows the standard Next.js App Router structure:

- `src/app/`: Contains all routes and pages.
  - `(main)/`: A route group for all authenticated/protected routes.
  - `login/`: The public login page.
- `src/components/`: Shared React components.
  - `ui/`: Components from `shadcn/ui`.
  - `auth/`, `dashboard/`, `users/`, etc.: Feature-specific components.
- `src/contexts/`: React contexts, e.g., `AuthContext`.
- `src/hooks/`: Custom React hooks.
- `src/lib/`: Core logic, utilities, and type definitions.
  - `api.ts`: Central API call handler.
  - `auth.ts`: Client-side auth utilities.
  - `definitions.ts`: TypeScript interfaces for all API DTOs.
  - `utils.ts`: General utility functions.
- `src/actions/`: Server Actions for form mutations and AI calls.
- `src/middleware.ts`: Handles route protection logic.
- `public/`: Static assets.
- `tailwind.config.ts`: Tailwind CSS configuration.
- `globals.css`: Global styles and theme variables.

