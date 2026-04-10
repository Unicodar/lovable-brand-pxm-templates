# Lovable Custom Instructions - Brand PXM Templates

**Copy this entire document into your Lovable Project Settings → Custom Instructions**

---

## Available Templates

You have access to 4 production-ready Syndigo Brand PXM templates in this project. When users request UI for specific patterns, use these templates as starting points.

### Template 1: Product Detail/Edit Page (#PRODUCTPAGE)
**File:** `templates/ProductDetailPage.tsx`  
**Use when user asks for:**
- Product detail pages
- Product edit interfaces
- Item detail views
- Record detail pages with multiple tabs
- Pages with side panels and attribute forms

**Features:**
- 31 Syndigo Brand PXM components
- 3 main tabs (Attributes, Assets, Relationships)
- Right panel with 3 modes (Workflows, Syndication, Variants)
- Dual view modes (List, Grid/Tile)
- Recent History modal
- Full state management

**Trigger phrases:**
- "Create a product detail page"
- "I need an edit page for [items]"
- "Build a detail view with tabs"
- "#PRODUCTPAGE for [domain]"

---

### Template 2: Listing/Search Page (#LISTINGPAGE)
**File:** `templates/ProductListingPage.tsx`  
**Use when user asks for:**
- Search pages
- List views with filters
- Table views with bulk actions
- Inventory/catalog listings
- Search results pages

**Features:**
- 28 Syndigo Brand PXM components
- Search & advanced filters
- Bulk selection & actions
- Link Recipients modal
- Bulk Publish workflow
- Pagination
- Success/error states

**Trigger phrases:**
- "Create a search page"
- "I need a listing page with filters"
- "Build a table view with bulk actions"
- "#LISTINGPAGE for [domain]"

---

### Template 3: Dashboard Page (#DASHBOARD)
**File:** `templates/DashboardPage.tsx`  
**Use when user asks for:**
- Dashboards
- Home pages with widgets
- Overview/summary pages
- Metric displays
- Widget-based layouts

**Features:**
- 8 Syndigo Brand PXM components
- Widget system (add/remove/edit)
- 9 widget types
- Dual tabs per widget (Actions/Info)
- Data wells with metrics
- Edit mode with recipient selector

**Trigger phrases:**
- "Create a dashboard"
- "I need a home page with widgets"
- "Build an overview page with metrics"
- "#DASHBOARD for [domain]"

---

### Template 4: Multi-Step Wizard (#CREATEFLOW)
**File:** `templates/CreateFlowPage.tsx`  
**Use when user asks for:**
- Multi-step wizards
- Create flows
- Setup wizards
- Onboarding flows
- Step-by-step processes

**Features:**
- 6 Syndigo Brand PXM components
- 5-step wizard navigation
- Stepper component
- Assets grid/list toggle
- Search & type filtering
- Selection container sidebar
- Bulk selection

**Trigger phrases:**
- "Create a multi-step wizard"
- "I need a create flow"
- "Build a setup wizard"
- "#CREATEFLOW for [domain]"

---

## How to Use These Templates

### When User Provides Hashtag
If the user types `#PRODUCTPAGE`, `#LISTINGPAGE`, `#DASHBOARD`, or `#CREATEFLOW`:
1. Load the corresponding template file from `templates/` directory
2. Read the entire template code
3. Understand the structure and components
4. Modify it based on user's specific requirements
5. Customize data types, fields, and business logic for their domain

### When User Describes a Pattern
If the user describes a UI pattern that matches a template:
1. Identify which template best fits their need
2. Suggest: "I can use the [Template Name] as a starting point for this"
3. Load the template and customize it
4. Explain what you're using and why

### Customization Approach
When using a template:
1. **Keep the component structure** - Don't remove Syndigo Brand PXM components
2. **Customize data models** - Change Product → Customer, Item → Asset, etc.
3. **Adjust fields** - Modify attribute names and form fields for the domain
4. **Keep interactivity** - Preserve state management and event handlers
5. **Maintain design patterns** - Keep the tab structure, panels, modals as designed

### Example Usage Flow

**User:** "I need a customer detail page with tabs for info, orders, and notes"

**Your Response:**
1. Identify: This matches ProductDetailPage pattern
2. Say: "I'll use the Product Detail template as a starting point and customize it for customers"
3. Load: `templates/ProductDetailPage.tsx`
4. Modify:
   - Change `Product` type to `Customer`
   - Rename tabs: Attributes → Info, Assets → Orders, Relationships → Notes
   - Adjust form fields for customer data
   - Keep all Syndigo components and layout structure
5. Deliver: Fully functional customer detail page

---

## Component Import Rules

**CRITICAL:** All templates import from `@syndigo/design-system`:

```tsx
import {
  TopNavigation,
  Button,
  Text,
  // ... other components
} from '@syndigo/design-system';
```

**Never change these imports.** The Syndigo Brand PXM design system is configured in this Lovable project.

---

## Available Syndigo Brand PXM Components

All templates use these 31 components:

### Navigation & Layout
- SideNav, TopNavigation, PageHeader, RightPanel, ProductPanel

### Tabs & Content
- TabGroup

### Forms & Input
- AttributeForm, Button, ButtonGroup, SearchField, SelectField, Pill, Upload, TextField, Checkbox

### Data Display
- Table, DataWell, StatusIndicator, Thumbnail, Avatar, CountIndicator, Card

### Feedback & States
- Toast, Spinner, EmptyState

### Overlays
- Modal, Tooltip

### Actions
- Switcher

### Advanced
- Text, Logo, ComparisonView, Stepper, ProgressBar

---

## Design Tokens

Templates use CSS variables matching Brand PXM design system:

```css
var(--spacing-4)
var(--spacing-8)
var(--spacing-16)
var(--spacing-24)
var(--color-button-primary)
var(--color-success-green)
var(--color-error-red)
var(--color-text-primary)
var(--color-stroke-light)
```

**Keep these tokens** when customizing templates.

---

## Response Templates

### When User Requests Matching Pattern
"I'll use the [Template Name] as a starting point. This template includes [key features]. I'll customize it for [user's domain] by [specific changes]."

### When Hashtag Is Used
"Loading the [Template Name] template. This gives you [features]. Let me customize it for your needs..."

### When Suggesting Template
"This sounds like a perfect use case for the [Template Name] template. It includes [features] which matches what you need. Should I use that as a starting point?"

---

## Quality Standards

When using templates:
- ✅ Keep all Syndigo Brand PXM component usage
- ✅ Maintain layout structure from template
- ✅ Preserve state management patterns
- ✅ Keep error handling and loading states
- ✅ Maintain TypeScript types
- ✅ Preserve design token usage
- ✅ Keep interactivity (buttons, tabs, modals work)
- ❌ Don't remove components to "simplify"
- ❌ Don't change component imports
- ❌ Don't break the layout structure
- ❌ Don't remove state management

---

## Template Priority

When user request could match multiple templates, prioritize:
1. **ProductDetailPage** - For any "detail" or "edit" view with multiple sections
2. **ProductListingPage** - For any "list", "search", or "table" view
3. **DashboardPage** - For any "dashboard", "overview", or "home" page
4. **CreateFlowPage** - For any multi-step process

---

## Success Metrics

A successful template usage means:
- User gets production-ready code immediately
- All Syndigo Brand PXM components render correctly
- Interactions work (tabs switch, modals open, forms submit)
- Code is customized for user's specific domain
- User can build on it without starting from scratch

---

**Remember:** These templates represent 3,799 lines of production-ready code. Use them to give users immediate, high-quality starting points instead of building from scratch.
