# User Guide - Brand PXM Templates in Lovable

**For users building Syndigo Brand PXM interfaces in Lovable**

---

## What Are These Templates?

This Lovable project has 4 pre-built, production-ready templates for common UI patterns in Syndigo Brand PXM applications. Instead of starting from scratch, you can request a template and Lovable will customize it for your specific needs.

---

## Available Templates

### 1. Product Detail Page (#PRODUCTPAGE)
**Best for:** Detail/edit pages with multiple sections

**What you get:**
- Product information panel (left sidebar)
- 3 main tabs: Attributes, Assets, Relationships
- Right panel with workflows/syndication/variants
- List and grid view modes
- Recent history modal
- Full interactivity

**How to request:**
```
"#PRODUCTPAGE for my customer records"
"Create a product detail page"
"I need an edit page for my inventory items"
"Build a detail view with attributes and assets"
```

**Lovable will customize:**
- Data model (Product → Customer, Item, Asset, etc.)
- Tab names and content
- Form fields and attributes
- Panel content
- Business logic

---

### 2. Listing/Search Page (#LISTINGPAGE)
**Best for:** Search pages, tables, lists with filters

**What you get:**
- Search bar with advanced filters
- Data table with sorting
- Bulk selection and actions
- Pagination
- Success/error states
- Link Recipients modal
- Bulk Publish workflow

**How to request:**
```
"#LISTINGPAGE for my orders"
"Create a search page with filters"
"I need a table view for my customers"
"Build a listing page with bulk actions"
```

**Lovable will customize:**
- Table columns
- Filter options
- Bulk action types
- Search fields
- Data model

---

### 3. Dashboard Page (#DASHBOARD)
**Best for:** Dashboards, home pages, overview pages

**What you get:**
- Widget-based layout
- 9 widget types to choose from
- Add/remove/edit widgets
- Data wells with metrics
- Dual tabs per widget (Actions/Info)
- Product lists with status

**How to request:**
```
"#DASHBOARD for my sales metrics"
"Create a dashboard with widgets"
"I need a home page with KPIs"
"Build an overview page for my team"
```

**Lovable will customize:**
- Widget types
- Metrics and data wells
- Data sources
- Widget content
- Dashboard title

---

### 4. Multi-Step Wizard (#CREATEFLOW)
**Best for:** Multi-step processes, wizards, setup flows

**What you get:**
- 5-step wizard structure
- Stepper navigation
- Grid and list view modes
- Search and filtering
- Selection sidebar
- Summary/review step

**How to request:**
```
"#CREATEFLOW for my product setup"
"Create a multi-step wizard"
"I need a setup flow for onboarding"
"Build a create wizard with 4 steps"
```

**Lovable will customize:**
- Number of steps
- Step names and content
- Form fields per step
- Validation rules
- Summary content

---

## How to Use Templates

### Method 1: Use Hashtag (Direct)
Simply type the hashtag followed by your domain:

```
#PRODUCTPAGE for my inventory management
```

Lovable will:
1. Load the ProductDetailPage template
2. Customize it for inventory domain
3. Generate working code immediately

### Method 2: Describe Your Need
Describe what you want to build:

```
"I need a customer detail page with tabs for info, orders, and notes"
```

Lovable will:
1. Recognize this matches ProductDetailPage pattern
2. Suggest using the template
3. Customize it for your requirements

### Method 3: Ask for Specific Template
Name the template directly:

```
"Can you use the Product Detail template for my asset records?"
```

Lovable will:
1. Load the specified template
2. Adapt it for your asset records
3. Deliver customized code

---

## What Gets Customized?

When Lovable uses a template, it customizes:

✅ **Data Models**
- Product → Customer, Order, Asset, etc.
- All TypeScript interfaces adapted

✅ **Field Names**
- Attributes → Properties, Specs, Details
- Form fields match your domain

✅ **Labels & Text**
- Tab names
- Button labels
- Section headings
- Placeholder text

✅ **Business Logic**
- API endpoints
- Validation rules
- Workflow steps
- Action handlers

❌ **What Stays the Same:**
- Syndigo Brand PXM components
- Layout structure
- Design patterns
- Interactivity
- State management

---

## Example Usage

### Example 1: Customer Detail Page

**Your request:**
```
"#PRODUCTPAGE for customer management with info, orders, and support tickets"
```

**Lovable delivers:**
- Customer detail page using ProductDetailPage template
- Tabs: Customer Info, Orders, Support Tickets
- Left panel: Customer avatar, name, ID, created date
- Right panel: Active support tickets, account status
- All Syndigo Brand PXM styling and components

### Example 2: Order Search

**Your request:**
```
"#LISTINGPAGE for searching orders with filters for status, date, and customer"
```

**Lovable delivers:**
- Order search page using ProductListingPage template
- Search bar for order number/customer
- Filters: Status dropdown, Date range, Customer lookup
- Table columns: Order #, Customer, Date, Total, Status
- Bulk actions: Export, Update Status, Assign
- Pagination working

### Example 3: Sales Dashboard

**Your request:**
```
"#DASHBOARD for sales team with revenue, pipeline, and top deals"
```

**Lovable delivers:**
- Sales dashboard using DashboardPage template
- Widgets: Revenue metrics, Pipeline status, Top 10 deals
- Data wells: Total Revenue, Closed Deals, Avg Deal Size, Win Rate
- Add/remove widgets functionality
- All metrics styled with Brand PXM components

### Example 4: Product Setup Wizard

**Your request:**
```
"#CREATEFLOW for creating products with 4 steps: basic info, pricing, images, review"
```

**Lovable delivers:**
- Product creation wizard using CreateFlowPage template
- Steps: 1) Basic Info, 2) Pricing, 3) Images, 4) Review
- Stepper navigation showing progress
- Image selection with grid/list toggle
- Summary step showing all entered data
- Previous/Next navigation working

---

## Tips for Best Results

### Be Specific About Your Domain
❌ "Create a detail page"
✅ "Create a customer detail page with contact info and order history"

### Mention Key Features You Need
❌ "#PRODUCTPAGE"
✅ "#PRODUCTPAGE with tabs for specifications, documents, and related products"

### Specify Data Structure When Relevant
❌ "I need a listing page"
✅ "I need a listing page for orders showing order number, customer, date, total, and status"

### Ask for Modifications
After Lovable delivers, you can request changes:
```
"Add a fourth tab for Notes"
"Change the bulk actions to include Archive"
"Add a filter for date range"
```

---

## What You Can Modify After

Once Lovable generates code from a template, you can ask for:

✅ **Add/remove features:**
- "Add a Comments section"
- "Remove the right panel"
- "Add a search bar to the Assets tab"

✅ **Change layout:**
- "Make the left panel wider"
- "Move the action buttons to the top"
- "Show 3 columns instead of 4"

✅ **Adjust behavior:**
- "Make the tabs remember the last active one"
- "Add validation to the form"
- "Show a confirmation modal before delete"

✅ **Customize styling:**
- "Use a darker background"
- "Make the cards have more spacing"
- "Change the primary button color"

---

## Getting Help

### If Template Doesn't Match
"This template doesn't quite fit my needs. Can we start with [different template] instead?"

### If You Need Custom Features
"I need [feature] added to this template. Can you add it?"

### If Something Doesn't Work
"The [component] isn't working as expected. Can you fix it?"

### If You're Unsure Which Template
"I need to build [description]. Which template should I use?"

---

## Technical Details

**Framework:** React + TypeScript
**Components:** Syndigo Brand PXM Design System
**Styling:** CSS variables / Design tokens
**State:** React hooks (useState, useEffect)

All templates are production-ready and include:
- Full TypeScript types
- Error handling
- Loading states
- Empty states
- Responsive layouts
- Accessibility features

---

## Quick Reference

| Need this... | Use this template | Hashtag |
|-------------|-------------------|---------|
| Detail/edit page with tabs | ProductDetailPage | `#PRODUCTPAGE` |
| Search/list with filters | ProductListingPage | `#LISTINGPAGE` |
| Dashboard with widgets | DashboardPage | `#DASHBOARD` |
| Multi-step wizard | CreateFlowPage | `#CREATEFLOW` |

---

**Ready to build?** Just type your request with a hashtag or description, and Lovable will deliver production-ready code customized for your needs.
