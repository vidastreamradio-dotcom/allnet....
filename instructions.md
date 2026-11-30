# Workspace Agent Instructions

Purpose
---
This file captures project-specific agent guidance derived from the recent conversation and established patterns in the repository. It is intended to be followed by code-assistant agents when making edits, creating features, or suggesting changes.

Scope
---
- Applies to this repository only: Allnetts Technology (Next.js app router + TypeScript + Firebase).
- Focused file types: `.ts`, `.tsx`, `.md`, `.env.local` edits that affect client/server behavior, and small infra/code changes (no big architecture rewrites without prior discussion).

Key Rules (derived from conversation)
---
1. Auth & Firebase
   - Use environment variables prefixed with `NEXT_PUBLIC_FIREBASE_` stored in `.env.local` for client-side Firebase config.
   - Initialize Firebase in `lib/firebase-client.ts` and export `auth`, `firestore`, and `storage`.
   - Partner profiles: persist under `partners/{uid}` in Firestore. Include `email`, `name`, `company`, `phone`, `address`, `logoUrl`, `createdAt`, `lastLoginAt`.
   - Billboards: store under `partners/{uid}/billboards`. Each billboard document should include `category`, `name`, `region`, `adFormat`, `rate`, `size`, `details`, `imageUrl`, `partnerName`, `partnerLogoUrl`, `verified`, `createdAt`, `updatedAt`.

2. Client UI
   - Components using client-side hooks or Firebase must use `"use client"` at the top of the file.
   - Use `sonner` for toast notifications and the existing UI primitives in `components/ui/*` for consistent styling.
   - Make partner screens fully responsive (mobile-first). Use Tailwind utility classes consistent with existing code style.
   - Use `next/image` for images; fallback to the repo's `unoptimized` next config where needed.

3. Input validation & sanitization
   - Validate and normalize inputs on the client before sending to Firebase:
     - Email: basic RFC-like regex, trimmed and lowercased.
     - Password: minimum 8 characters, reject quotes/backslashes (`["'\\]`).
     - Phone: E.164-ish format; accept `+` prefixed international numbers.
     - Address: trim and ensure reasonable length (>= 5 chars) and strip quote/backslash characters.
   - Do not attempt to rely on client-side sanitization as sole protection — enforce server-side/Firestore rules and validate on any server APIs.

4. Phone verification & recaptcha
   - Use Firebase phone verification with an invisible `RecaptchaVerifier` instance stored on `window.recaptchaVerifier` to avoid duplicate renders.
   - Link phone with `linkWithPhoneNumber(auth.currentUser, phone, verifier)` on signup, then `confirmationResult.confirm(code)`.

5. Local state and events
   - Persist partner minimal auth snapshot in localStorage using `lib/partner-store.ts` with key `allnet_partner_auth` and dispatch `allnet_partner_store_update` when changed.
   - Keep local snapshot fields: `isLoggedIn`, `uid`, `email`, `name`, `company`, `phone`, `address`, `logoUrl`.

6. Live updates and merging
   - Use Firestore `onSnapshot` and `collectionGroup` where public lists must include partner data (e.g., `CategoryView` listens to `collectionGroup('billboards')`).
   - Implement `getAllBillboards(staticItems, partnerItems?)` to merge static directory items with remote partner items; partner items override static items with matching `id` and are prepended when new.

7. Storage paths and images
   - Upload partner logos to Firebase Storage path `partner-logos/{uid}/{filename}` and store download URL in partner doc as `logoUrl`.
   - When publishing new billboards, include `partnerLogoUrl` and `partnerName` for easy public rendering.

8. Firestore security (developer recommendations)
   - Enforce Firestore rules so partners can only write to `partners/{uid}` when `request.auth.uid == uid`.
   - Enforce that writes to `partners/{uid}/billboards` must include `createdAt` and only allow the document owner to write/delete.
   - Prevent public writes to top-level collections; use `request.auth != null` checks where needed.

9. Testing & validation
   - Run `pnpm exec tsc --noEmit` to validate TypeScript after edits.
   - When adding Firebase-dependent code, include fallback UI and guard `typeof window !== 'undefined'` where appropriate.

Examples: prompts agents should accept
---
- "Create a responsive signup form at `components/partner/PartnerAuthView.tsx` with email/password/phone verification following project rules."
- "Subscribe to `partners/*/billboards` and merge into category listing; show partner logo and 'Verified' badge." 
- "Add Firebase Storage upload UI for partner logos and persist `logoUrl` to partner doc." 

Ambiguities / Questions
---
- Should `verified` be automatically set on upload, or require manual admin verification? (Default: set `verified: true` for signups, but prefer admin flow if fraud is a concern.)
- Are server-side APIs planned (Edge/Serverless) for additional validation or should the app rely only on client Firebase SDK + Firestore rules? (Recommend adding server validation for critical flows.)

Iterate & governance
---
1. Drafted this guidance from the conversation history. Save it as `instructions.md` in repo root.
2. Ask clarifying questions where noted above (two questions flagged).
3. After confirmation, we can: a) add Firestore security rules snippets; b) create UI for admin verification; c) add E2E tests for auth flows.

Task done summary
---
- Created workspace instruction document capturing the conversation-derived rules and conventions.
- Suggested Firestore data shapes and storage paths, client validation rules, and live-sync patterns.

Security recommendation (best next step)
---
Implement granular Firestore Security Rules to restrict writes to only authenticated owners and require server-side validation for fields like `rate` and `verified`. Additionally, enable Firebase App Check and require recaptcha verification for phone flows.

Recommended next UI to build
---
Add a small admin UI that lists newly-created partner billboards and allows a human operator to flip `verified` before they appear public. This reduces fraud and provides an approval audit trail.

Saved examples
---
- Where to add: `instructions.md` (this file) in repo root.
- Quick validation commands:
```bash
pnpm exec tsc --noEmit
pnpm run dev
```

If anything here should be stricter or only apply to particular files, tell me which items to tighten and I will update this instructions.md accordingly.
