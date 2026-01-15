# UMass Student Marketplace - Walkthrough

The **UMass Student Marketplace** is a fully functional web application designed for students to buy and sell items safely.

## Features Implemented
1.  **Authentication**: Simple email-based sign-in (simulation) checking for `@umass.edu` domain.
2.  **Marketplace**: Browse items with filters (Category, Search) and view grid layout.
3.  **Item Details**: View full item details, seller verification status, and contact seller.
4.  **Posting**: List new items with "Preview" mode before publishing.
5.  **Dashboard**: View your active listings and profile summary.

## How to Test

### 1. Start the Application
- The Backend server is running on `http://localhost:3001`.
- The Frontend client is running on `http://localhost:5173` (check terminal output for exact port).

### 2. User Flow
1.  **Landing Page**: Go to `/`. Click "Sign in with UMass Email".
    -   Enter `john@umass.edu` (or any `@umass.edu` email).
    -   Click "Sign In".
2.  **Browse**: You will be redirected to `/browse`.
    -   See the list of items (initially empty).
    -   Try the search bar or category filter.

![Verified Marketplace Page](file:///C:/Users/rahul/.gemini/antigravity/brain/5eb98530-b6be-431b-95a1-578aa7c036e1/verified_marketplace_page_1768479064852.png)

3.  **List an Item**: Click "Sell" or "List Item".
    -   Fill in the form (Title: "Study Desk", Price: 50, etc.).
    -   Click "Show Preview" to see how it looks.
    -   Click "Post Listing".
4.  **Verify Listing**: You'll be redirected to Marketplace. Your new item should appear.
5.  **Dashboard**: Click the User icon in the navbar -> "Profile" or go to `/dashboard`.
    -   See your "Active Listings" count incremented.
    -   See your item in the list.
6.  **Item Details**: Click on an item card.
    -   See the details page.
    -   Click "Contact Seller" to reveal contact info and fee notice.

## Tech Stack
-   **Frontend**: React, Vanilla CSS (Variables/System), Lucide Icons.
-   **Backend**: Node.js, Express, SQLite.
-   **Communication**: REST API.

## Design
-   **Colors**: UMass Maroon (`#881c1c`) as primary.
-   **Typography**: Clean sans-serif fonts.
-   **Components**: Reusable Cards, Buttons, Inputs.
