# UMass Student Marketplace Implementation Plan

## Goal Description
Create a modern, responsive resale marketplace specifically for verified UMass Amherst students. The platform will facilitate buying and selling of used items with a 5% commission model.

## User Review Required
> [!IMPORTANT]
> - **Tech Stack**: Frontend will use React (Vite) with **Vanilla CSS** (no Tailwind) to ensure maximum design control. Backend will be Node.js/Express.
> - **Authentication**: "Sign in with UMass Email" will be simulated for this implementation (checking for `@umass.edu` domain) as real OAuth requires credentials.
> - **Database**: For ease of setup and delivery, a local JSON-based persistence or SQLite will be used.

## Proposed Changes

### Project Structure
- `client/`: React Application
- `server/`: Node.js Express Application

### Shared
- **Types**: Interfaces for `Item`, `User`, `Transaction`.

### Client (Frontend)
- **Framework**: Vite + React
- **Styling**: Vanilla CSS with CSS Variables for theming.
- **Theme**:
    - Primary: `#881c1c` (UMass Maroon)
    - Secondary: `#4f4f4f` (Dark Gray)
    - Background: `#f4f4f4` (Light Gray)
    - Surface: `#ffffff` (White/rounded cards)
- **Pages**:
    1.  `Landing`: Hero section, clear CTAs.
    2.  `Marketplace`: Grid view, sidebar filters.
    3.  `ItemDetail`: Large images, seller info, contact button.
    4.  `PostItem`: Form with preview.
    5.  `Dashboard`: User listings, messages.

### Server (Backend)
- **Framework**: Express.js
- **Data Store**: Lowdb (JSON file) or simple in-memory array for strictly local demo, or SQLite. *Decision: SQLite for better structure but ease of use.*
- **API Endpoints**:
    - `POST /api/auth/login`: Verify email domain, return token/user.
    - `GET /api/items`: List items with filters.
    - `GET /api/items/:id`: Get item details.
    - `POST /api/items`: Create new listing.
    - `POST /api/connect`: Handle buyer-seller connection (trigger fee notice).

## Verification Plan
### Automated Tests
- N/A for this rapid prototype.

### Manual Verification
- **Flow 1 (Seller)**: Login with `@umass.edu` -> Post Item -> Verify it appears on Dashboard.
- **Flow 2 (Buyer)**: Browse Marketplace -> Filter by Category -> View Item -> Click "Contact Seller" -> Verify Commission Notice.
