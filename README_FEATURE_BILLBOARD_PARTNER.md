# Billboard Partner Network & Rate Card Management Feature

This document outlines the architecture, state synchronization, design standards, and user flow for the **Billboard Partner Portal (`/billboard-partner`)**.

---

## 🌟 Overview & Objectives

The **Billboard Partner Portal** allows outdoor advertising asset owners, media agencies, and billboard managers across Nigeria to partner with **Allnet Advertising Agency**. Partners can list their billboard inventory (Digital LED, Static Unipoles, Overhead Gantries, Lamp Posts, etc.), specify exact dimensions, set monthly rate card prices, and update their pricing in real-time.

---

## 🎯 Key Features Implemented

### 1. Dynamic Billboard CTA Banner (`/category/billboard`)
- Replaced the standard callout banner on the `/category/billboard` page with a dedicated partner acquisition section:
  - **Heading:** `Market your Billboard with us`
  - **Description:** `"Own or manage high-impact outdoor billboards in Nigeria? Partner with Allnet to list your locations, showcase rate cards, and connect with top advertisers nationwide."`
  - **Button:** `Partner With Us` (links directly to `/billboard-partner`).

### 2. Prototype Partner Authentication (`/billboard-partner`)
- Inspired by **Shadcn UI `login-04` split-screen layout**:
  - **Left Form Section:**
    - Sign In / Sign Up toggle modes.
    - Fields: Email, Password, Full Name & Company/Agency Name (on Sign Up).
    - **Primary Blue Button:** Uses the site's brand primary blue (`bg-blue-600 hover:bg-blue-700 text-white font-medium`) instead of dark black.
    - Social login prototypes (Apple, Google, Meta).
  - **Right Visual Section:**
    - Auto-scrolling image carousel cycling through `/BB1.jpg`, `/BB2.jpg`, and `/BB3.jpg` every 4 seconds.
    - Interactive dot indicators for manual slide navigation.
    - Overlaid with a glassmorphic badge highlighting Allnet OOH Partner benefits.

### 3. Partner Admin Dashboard
- **My Billboard Listings (Admin View):**
  - Displays all active billboards owned or managed by the partner.
  - Features an **"Update Price"** inline editor allowing partners to change rate card pricing (e.g., from `₦2.5M/mo` to `₦2.2M/mo`).
  - Delete/remove listing capabilities for custom partner items.
- **Add New Billboard Submission Form:**
  - **Title / Location Name** (e.g., *Third Mainland Bridge High-Traffic Digital LED*)
  - **State / Region** (Dropdown covering Nigerian States & FCT Abuja)
  - **Format / Category** (*Digital LED*, *Static Unipole*, *Overhead Gantry*, *Bridge Panel*, *Lamp Post*, etc.)
  - **Dimensions / Size** (e.g., `60ft x 20ft (18m x 6m)`)
  - **Rate Card Price** (e.g., `₦2.1M/mo`)
  - **Location Details & Daily Impressions**
  - **Showcase Image Selector** (Choose preset showcase assets `BB1`, `BB2`, `BB3`).

### 4. Real-Time State & Directory Synchronization (`lib/partner-store.ts`)
- Utilizes a custom client store backed by `localStorage` and a broadcast event listener (`allnet_partner_store_update`).
- When a partner adds a new billboard or updates a rate card price:
  1. The change is persisted in local storage.
  2. The store dispatches an update event.
  3. The main `/category/billboard` directory instantly updates without requiring a page reload!

### 5. Billboard Size / Dimensions Integration (`lib/media-data.ts`)
- Updated `MediaItem` interface with `size?: string`.
- Populated size dimensions for default billboard inventory:
  - `Lekki Toll Gate Digital LED Screen`: `60ft x 20ft (18m x 6m)`
  - `Ikeja Along Flyover LED Gantry`: `50ft x 15ft (15m x 4.5m)`
  - `Abuja City Center (Maitama Junction)`: `40ft x 15ft (12m x 4.5m)`
  - `Port Harcourt Aba Road Gantry`: `48ft x 18ft (14.6m x 5.5m)`
  - `Ibadan Challenge Roundabout LED Screen`: `36ft x 12ft (11m x 3.6m)`
- Rendered size badges in both desktop table rows and mobile card views across the site.

---

## 🛠 File Structure & Key Components

| File | Description |
| :--- | :--- |
| `app/billboard-partner/page.tsx` | Route page definition for the Billboard Partner Portal. |
| `components/partner/BillboardPartnerView.tsx` | Split-screen Auth UI & Partner Admin Dashboard component. |
| `lib/partner-store.ts` | LocalStorage state manager & cross-component event sync. |
| `lib/media-data.ts` | Updated `MediaItem` interface with `size?: string` & billboard dimension data. |
| `components/category/CategoryView.tsx` | Updated directory view displaying billboard size badges & synced listings. |
| `components/layout/Footer.tsx` | Dynamic CTA callout banner displaying *"Market your Billboard with us"*. |
| `components/layout/Navbar.tsx` | Added navigation link to `/billboard-partner`. |

---

## 🧪 Testing the Prototype

1. Navigate to `/category/billboard` and scroll down to the callout banner (*"Market your Billboard with us"*).
2. Click **"Partner With Us"** to enter `/billboard-partner`.
3. Sign in or create a partner account using the blue button form.
4. On the Partner Dashboard, click **"+ Add New Billboard"**, fill in location details, dimensions (e.g. `70ft x 20ft`), rate price (e.g. `₦3.0M/mo`), and click **"Publish Billboard Listing"**.
5. Switch to the **"My Billboard Listings"** tab to test the **"Update Price"** button.
6. Click **"View Live Directory"** or visit `/category/billboard` to confirm your newly added billboard appears live on the directory!
