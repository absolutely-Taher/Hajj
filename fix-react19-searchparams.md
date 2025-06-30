# React 19 useSearchParams Fix Guide

## Issue

React 19 requires different handling for `useSearchParams()` and `params` depending on whether you're in a client or server component.

## Correct Usage

### Client Components (useSearchParams)

**✅ CORRECT - No use() wrapper needed:**

```javascript
import { useSearchParams } from "next/navigation";

export default function Page() {
  const searchParams = useSearchParams(); // ✅ Correct for client components
  const searchTerm = searchParams.get("search");
}
```

### Server Components (params)

**✅ CORRECT - use() wrapper required:**

```javascript
import { use } from "react";

export default async function Page({ params }) {
  const { userID } = await use(params); // ✅ Correct for server components
}
```

## What I Fixed

### Client Components (Fixed - Removed use() wrapper):

- ✅ `app/_components/Pagination.jsx`
- ✅ `app/_components/OrdersList.jsx`
- ✅ `app/campaign/page.js`
- ✅ `app/charity/page.js`
- ✅ `app/supplier/leftovers/page.js`
- ✅ `app/supplier/surplus-requests/page.js`
- ✅ `app/supplier/requests/page.js`
- ✅ `app/supplier/supplies-list/page.js`
- ✅ `app/kitchen/supplies/page.js`
- ✅ `app/kitchen/requests/page.js`
- ✅ `app/kitchen/surplus-requests/page.js`
- ✅ `app/kitchen/leftovers/page.js`
- ✅ `app/charity/donations/page.js`
- ✅ `app/kitchen/meals-list/page.js`
- ✅ `app/kitchen/orders/page.js`
- ✅ `app/admin/users/page.js`
- ✅ `app/admin/new-users/page.js`

### Server Components (Fixed - Added use() wrapper):

- ✅ `app/admin/users/[userID]/page.js`
- ✅ `app/campaign/[mealID]/page.js`
- ✅ `app/charity/[surplusID]/page.js`
- ✅ `app/admin/new-users/[userID]/page.js`

## Why This Happens

- **Client Components**: `useSearchParams()` returns a synchronous object that can be used directly
- **Server Components**: `params` returns a promise-like object that must be unwrapped with `use()`

## Testing

After fixing, test by:

1. Navigating to pages with search params (client components)
2. Navigating to dynamic routes (server components)
3. Hovering over charts
4. Using pagination and filters
