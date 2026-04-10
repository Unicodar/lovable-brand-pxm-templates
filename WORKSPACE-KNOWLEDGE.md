# Syndigo Brand PXM Templates - Workspace Knowledge

**For: All Lovable projects at Syndigo**  
**Access: Company-wide**

---

## Available Production Templates

Syndigo provides 4 production-ready UI templates for common Brand PXM patterns. These templates use the full Syndigo Design System and are maintained at:

**Repository:** https://github.com/Unicodar/lovable-brand-pxm-templates

---

## Template 1: Product Detail Page

**Hashtag:** `#PRODUCTPAGE`  
**File:** `templates/ProductDetailPage.tsx`  
**Lines:** 1,180  
**Components:** 31 Syndigo components

### When to Use
- Product detail/edit pages
- Item detail views with multiple tabs
- Record detail pages with side panels
- Entity edit interfaces with complex attribute forms

### What It Provides
- Left ProductPanel (thumbnail, favorite, metadata)
- Top navigation with PageHeader
- 3 main tabs: Attributes, Assets, Relationships
- Right panel with 3 modes: Workflows, Syndication, Variants
- Dual view modes: List, Grid/Tile
- Recent History modal
- All 13 screen variations
- Full state management (21 variables)

### Components Used
SideNav, TopNavigation, PageHeader, RightPanel, ProductPanel, TabGroup, AttributeForm, Button, ButtonGroup, SearchField, SelectField, Pill, Upload, Table, DataWell, StatusIndicator, Thumbnail, Avatar, CountIndicator, Toast, Spinner, EmptyState, Modal, Tooltip, Switcher, Text, Logo, ComparisonView

### Figma Source
**Name:** PDP Layout: Always-Visible panel  
**Link:** https://www.figma.com/design/EHfbExBkFcoutNbRjS6xfZ/

### User Trigger Phrases
- "#PRODUCTPAGE for [domain]"
- "Create a product detail page"
- "I need an edit page for [items]"
- "Build a detail view with tabs"

---

## Template 2: Listing/Search Page

**Hashtag:** `#LISTINGPAGE`  
**File:** `templates/ProductListingPage.tsx`  
**Lines:** 960  
**Components:** 28 Syndigo components

### When to Use
- Search pages with filters
- List/table views with bulk actions
- Inventory/catalog listings
- Search results pages
- Data grids with pagination

### What It Provides
- Search bar with FilterDropdown
- Advanced filter panel (modal)
- Data table with sorting
- Bulk selection with actions
- Link Recipients modal
- Bulk Publish workflow (9 steps)
- Success/error/partial states
- Pagination
- All 16 screen variations

### Components Used
SideNav, TopNavigation, PageHeader, Button, ButtonGroup, SearchField, FilterDropdown, FilterPanel, SelectField, Pill, Table, Thumbnail, Avatar, StatusIndicator, CountIndicator, Modal, Toast, EmptyState, Spinner, Text, Checkbox

### Figma Source
**Name:** CES GDSN: Enhance Search  
**Link:** https://www.figma.com/design/JUzb8yCFJza1YOZWiXQgfB/

### User Trigger Phrases
- "#LISTINGPAGE for [domain]"
- "Create a search page"
- "I need a listing page with filters"
- "Build a table view with bulk actions"

---

## Template 3: Dashboard Page

**Hashtag:** `#DASHBOARD`  
**File:** `templates/DashboardPage.tsx`  
**Lines:** 812  
**Components:** 8 Syndigo components

### When to Use
- Dashboard/home pages
- Overview pages with widgets
- Metric display pages
- Widget-based layouts
- Summary pages with KPIs

### What It Provides
- Widget system (add/remove/edit)
- 9 widget types available
- Dual tabs per widget: Actions, Info
- Data wells with colored metrics
- Product lists with status badges
- Progress bar indicators
- Add Widget modal (searchable gallery)
- Edit mode with recipient selector
- All 14 screen variations

### Components Used
Button, Modal, SearchField, Card, TabGroup, DataWell, EmptyState, TextField, SelectField, ProgressBar, Text, Thumbnail, StatusIndicator

### Figma Source
**Name:** Dashboard Widget - Get it Synchronized  
**Link:** https://www.figma.com/design/spfuuTec0tcm4KuksW7hYs/

### User Trigger Phrases
- "#DASHBOARD for [domain]"
- "Create a dashboard"
- "I need a home page with widgets"
- "Build an overview page with metrics"

---

## Template 4: Multi-Step Wizard

**Hashtag:** `#CREATEFLOW`  
**File:** `templates/CreateFlowPage.tsx`  
**Lines:** 847  
**Components:** 6 Syndigo components

### When to Use
- Multi-step wizards
- Create/setup flows
- Onboarding processes
- Step-by-step data entry
- Configuration wizards

### What It Provides
- 5-step wizard structure (customizable)
- Stepper navigation with progress
- Assets step with grid/list toggle
- Search and type filtering
- Selection container sidebar (280px)
- Bulk selection with "Select All"
- Summary/review step
- Previous/Next navigation
- All 10 screen variations

### Components Used
Modal, Button, SearchField, Checkbox, SelectField, TextField, EmptyState, Stepper, Text

### Figma Source
**Name:** RS - 109877 Selection Container in the Assets Step of the Create Flow  
**Link:** https://www.figma.com/design/yY18I2R7N11FqjFZasY86T/

### User Trigger Phrases
- "#CREATEFLOW for [domain]"
- "Create a multi-step wizard"
- "I need a setup flow"
- "Build a creation wizard"

---

## How AI Should Use These Templates

### Recognition Phase
When user request matches a template pattern:

1. **Identify the pattern:**
   - "Detail page" → ProductDetailPage
   - "Search/list/table" → ProductListingPage
   - "Dashboard/widgets" → DashboardPage
   - "Wizard/multi-step" → CreateFlowPage

2. **Confirm with user:**
   ```
   "I can use the [Template Name] as a starting point for this.
   It includes [key features]. I'll customize it for [user's domain].
   Should I proceed?"
   ```

3. **Or auto-proceed if hashtag used:**
   If user types `#PRODUCTPAGE`, immediately load that template.

### Loading Phase
1. Read the ENTIRE template file from `templates/[TemplateName].tsx`
2. Understand its structure, components, and state management
3. Identify what needs customization

### Customization Phase
Modify the template for user's domain:

**CUSTOMIZE:**
- ✅ TypeScript types (Product → Customer, Order, Asset)
- ✅ Field names (shortDescription → email, name, etc.)
- ✅ Tab names (Attributes → Info, Specifications, etc.)
- ✅ Form fields (adapt to domain data model)
- ✅ Labels and text content
- ✅ API endpoints and data fetching
- ✅ Business logic and validation
- ✅ Mock data values

**PRESERVE:**
- ❌ Component imports from '@syndigo/design-system'
- ❌ Layout structure (panels, sections, modals)
- ❌ Design patterns (tab behavior, panel toggle, etc.)
- ❌ State management patterns
- ❌ Design tokens (CSS variables)
- ❌ Interactivity (handlers, events)
- ❌ Edge cases (loading, error, empty states)

### Delivery Phase
1. Show customized code
2. Explain what was changed and why
3. Point out preserved features user can leverage
4. Offer to make additional modifications

---

## Integration with Syndigo Design System Enforcer

Templates work WITH the existing design system workflow:

### Scenario A: User requests template explicitly
**User:** "#PRODUCTPAGE for customer management"

**AI Response:**
1. Skip component mapping (template already has 31 components)
2. Load ProductDetailPage.tsx
3. Customize for customer domain
4. Deliver working code
5. Follow up: "Want to modify anything?"

### Scenario B: User describes pattern that matches template
**User:** "Create a customer detail page with tabs"

**AI Response:**
1. Recognize → ProductDetailPage pattern
2. Ask: "I can use the Product Detail template (31 components, full state management). Should I start with that or build from scratch?"
3. If "use template" → proceed with template
4. If "from scratch" → use component mapping workflow

### Scenario C: Template doesn't fit
**User:** "Create a simple login form"

**AI Response:**
1. No template matches
2. Use standard Syndigo Design System Enforcer workflow
3. Do component mapping (Step 1A-1E)
4. Wait for approval
5. Implement with DS components

---

## Template Modification Rules

When user requests changes to generated template code:

**Allowed modifications:**
- Add/remove tabs or sections
- Change form fields
- Adjust layout proportions
- Add new features (still using DS components)
- Customize styling (using design tokens)
- Add business logic

**Requires approval:**
- Remove core components (e.g., remove ProductPanel)
- Change component structure significantly
- Use non-DS components
- Break design patterns

**Ask permission:**
```
"Removing [component] will change the [pattern] structure.
This template is designed for [use case].
Should I proceed or suggest an alternative?"
```

---

## Quality Standards for Template Usage

When delivering template-based code:

✅ **Component preservation:** All original DS components still present (unless explicitly removed)
✅ **Type safety:** All TypeScript interfaces updated for new domain
✅ **State management:** Original state patterns preserved and working
✅ **Interactivity:** Tabs, buttons, modals all functional
✅ **Edge cases:** Loading, error, empty states implemented
✅ **Design tokens:** CSS variables maintained
✅ **Import structure:** All from '@syndigo/design-system'
✅ **Comments:** Note which template was used as starting point

---

## Template Priority Decision Tree

When user request is ambiguous:

```
Is it a detail/edit view with multiple sections?
  YES → Suggest ProductDetailPage
  NO ↓

Is it a list/search/table view?
  YES → Suggest ProductListingPage
  NO ↓

Is it a dashboard/overview/home page?
  YES → Suggest DashboardPage
  NO ↓

Is it a multi-step process?
  YES → Suggest CreateFlowPage
  NO ↓

Does not match templates → Use component mapping workflow
```

---

## Success Metrics

Template usage is successful when:

✅ User gets working UI in <2 minutes
✅ Code is production-ready immediately
✅ All Syndigo DS components render correctly
✅ Interactions work (tabs switch, modals open, forms validate)
✅ Code is properly customized for user's domain
✅ User can build on it without starting from scratch
✅ Design patterns are preserved
✅ No component mapping needed (template already has it)

---

## Common Template Usage Patterns

### Pattern 1: Direct Hashtag
```
User: "#PRODUCTPAGE for inventory items"
AI: [loads template, customizes, delivers code]
```

### Pattern 2: Description Match
```
User: "Create a search page for orders with filters"
AI: "I'll use the Product Listing template (28 components). Customizing for orders..."
AI: [delivers code]
```

### Pattern 3: User Unsure
```
User: "I need a page for managing customers"
AI: "For customer management, I recommend:
- Product Detail template (if editing one customer)
- Product Listing template (if showing customer list)
Which fits better?"
User: "Detail"
AI: [loads ProductDetailPage, customizes]
```

### Pattern 4: Template + Modifications
```
User: "#DASHBOARD for sales"
AI: [delivers dashboard]
User: "Add a fifth widget type for forecasts"
AI: [adds widget type using DS components, preserves template structure]
```

---

## Documentation Links

- **Full user guide:** https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/USER-GUIDE.md
- **Setup instructions:** https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/SETUP-CHECKLIST.md
- **Figma sources:** See template sections above

---

**Maintained by:** Syndigo Design System Team  
**Contact:** Fess (Gideon Awolesi) - Design Engineer  
**Version:** 1.0.0  
**Last Updated:** 2026-04-10
