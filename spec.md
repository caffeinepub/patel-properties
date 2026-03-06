# Patel Properties

## Current State
- Full rental property site with Home, Units, Apply, Contact, About, Admin pages
- Backend stores units (id, buildingAddress, unitNumber, bedrooms, bathrooms, description, images[], isAvailable)
- Admin panel (password: 2580) allows add/edit/delete units with drag-and-drop photo uploads
- Units page shows buildings as accordions; each building expands to show unit cards (PropertyCard component)
- PropertyCard shows photo gallery, bed/bath, description, availability badge, and contact button
- No price field on units
- Hero image on homepage is hardcoded to `/assets/generated/hero-banner.dim_1920x600.png`
- No site settings section in admin

## Requested Changes (Diff)

### Add
- `pricePerMonth` field (Nat, stored as 0 when not set) to the `Unit` type in the backend
- `getSiteSettings` and `updateSiteSettings` backend functions to store a single `heroImageUrl` text value
- Unit Detail Page (`/units/:unitId`) — new frontend route showing full details for a single unit: photo gallery (with navigation), address, unit number, bedrooms, bathrooms, price per month, description, availability status badge, and "Contact for Availability & Showing" button
- "Site Settings" section in Admin panel above the units list: hero image uploader (drag-and-drop, same pattern as unit photo uploader), preview of current hero image
- Price per month field in the unit edit form in Admin panel
- Price per month displayed on PropertyCard (unit list accordion) and on the Unit Detail Page
- Clicking a unit card on the Units page navigates to `/units/:unitId`

### Modify
- `Unit` type: add `pricePerMonth: Nat` field
- `addUnit` / `updateUnit` backend functions: add `pricePerMonth` parameter
- `backend.d.ts`: add `pricePerMonth: bigint` to `Unit`, update function signatures
- `useQueries.ts`: update `useAddUnit` and `useUpdateUnit` to pass `pricePerMonth`
- `PropertyCard`: add price display, make card clickable to navigate to unit detail page (keep contact button too)
- `UnitFormData` in AdminPage: add `pricePerMonth` field
- `unitToForm` / `handleSaveNew` / `handleSaveEdit` in AdminPage: wire pricePerMonth
- `HomePage`: read heroImageUrl from backend site settings; fall back to the static asset if not set
- `App.tsx`: register `/units/:unitId` route pointing to new `UnitDetailPage`
- `UnitsPage` seed data: include `pricePerMonth: 0n` for all seed units

### Remove
- Nothing removed

## Implementation Plan
1. Update `main.mo`: add `pricePerMonth` to Unit type and all CRUD functions; add `SiteSettings` type with `heroImageUrl`, and `getSiteSettings` / `updateSiteSettings` functions
2. Regenerate `backend.d.ts` to reflect new types and function signatures
3. Update `useQueries.ts`: add `pricePerMonth` to add/update hooks; add `useGetSiteSettings` and `useUpdateSiteSettings` hooks
4. Update `UnitsPage.tsx` seed data to include `pricePerMonth: 0n`
5. Update `PropertyCard.tsx`: show price if > 0, make card clickable to navigate to `/units/:unitId`
6. Create `UnitDetailPage.tsx` at `/units/:unitId`: full detail view with photo gallery, all unit fields, and contact button
7. Update `AdminPage.tsx`: add `pricePerMonth` to form; add Site Settings section above units list with hero image uploader
8. Update `HomePage.tsx`: load heroImageUrl from backend via `useGetSiteSettings`, use it for hero background
9. Register new route in `App.tsx`
