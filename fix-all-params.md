# Complete React 19 Params Fix Guide

## Issue

React 19 requires wrapping both `useSearchParams()` and `params` with `React.use()` hook.

## Files That Need Params Fix

### Dynamic Route Files (Server Components)

These files need `params` wrapped with `use()`:

1. `app/supplier/supplies-list/[supplyID]/page.js`
2. `app/supplier/surplus-requests/[orderID]/page.js`
3. `app/supplier/requests/[requestID]/page.js`
4. `app/kitchen/meals-list/[mealID]/page.js`
5. `app/kitchen/surplus-requests/[orderCode]/page.js`
6. `app/kitchen/supplies/[productID]/page.js`
7. `app/kitchen/requests/[orderCode]/page.js`
8. `app/kitchen/orders/[orderCode]/page.js`
9. `app/campaign/orders/[orderCode]/page.js`
10. `app/charity/donations/[donationCode]/page.js`
11. `app/admin/bills/[type]/[billCode]/page.js`
12. `app/admin/users/[userID]/[itemID]/[type]/page.js`

## Fix Pattern for Server Components

**Replace:**

````javascript
import { use } from "react";

   import { use } from "react";
export default async function Page({ params }) {
  const { userID } = await use(params);
}

**With:**
```javascript
import { use } from "react";

import { use } from "react";

   import { use } from "react";
export default async function Page({ params }) {
  const { userID } = await use(params);
}

## Quick Fix Commands

### For Server Components (params):
```bash
# Find all files with params usage
find app -name "*.js" | xargs grep -l "await params"

# Then manually fix each file by:
# 1. Adding: import { use } from "react";
# 2. Changing: const { userID } = await use(params);
#    To: const { userID } = await use(params);
````

### For Client Components (useSearchParams):

```bash
# Find all files with useSearchParams usage
find app -name "*.js" | xargs grep -l "useSearchParams"

# Then manually fix each file by:
# 1. Adding: import { use } from "react";
# 2. Changing: const searchParams = useSearchParams();
#    To: const searchParams = use(useSearchParams());
```

## Global Search and Replace

### For Server Components:

**Search for:**

````javascript
import { use } from "react";

   import { use } from "react";
export default async function Page({ params }) {
}

**Replace with:**
```javascript
import { use } from "react";

import { use } from "react";

   import { use } from "react";
import { use } from "react";
export default async function Page({ params }) {
}

**Then search for:**
```javascript
const { userID } = await use(params);
````

**Replace with:**

```javascript
const { userID } = await use(params);
```

### For Client Components:

**Search for:**

```javascript
import { useSearchParams } from "next/navigation";
```

**Replace with:**

```javascript
import { useSearchParams } from "next/navigation";
import { use } from "react";
```

**Then search for:**

```javascript
const searchParams = useSearchParams();
```

**Replace with:**

```javascript
const searchParams = use(useSearchParams());
```

## Why This Happens

React 19 introduced the `use()` hook to handle async data fetching and suspense boundaries. Both `useSearchParams()` and `params` return promise-like objects that need to be unwrapped with `use()`.

## Testing

After fixing, test by:

1. Navigating to dynamic routes
2. Hovering over charts
3. Using pagination
4. Using search and filters
5. Accessing user details pages
6. Viewing order details pages
