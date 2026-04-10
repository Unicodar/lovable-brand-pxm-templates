# Lovable Brand PXM Templates

Production-ready templates for Syndigo Brand PXM interfaces, designed for AI-assisted code generation in Lovable.

## 📦 Templates

This repository contains 4 complete UI templates built with **31 Syndigo Brand PXM components**:

| Template | Lines | Components | Hashtag | Purpose |
|----------|-------|------------|---------|---------|
| [ProductDetailPage](templates/ProductDetailPage.tsx) | 1,180 | 31 | `#PRODUCTPAGE` | Product detail/edit pages |
| [ProductListingPage](templates/ProductListingPage.tsx) | 960 | 28 | `#LISTINGPAGE` | Search/listing/table pages |
| [DashboardPage](templates/DashboardPage.tsx) | 812 | 8 | `#DASHBOARD` | Dashboard/widget pages |
| [CreateFlowPage](templates/CreateFlowPage.tsx) | 847 | 6 | `#CREATEFLOW` | Multi-step wizards |

**Total:** 3,799 lines of production TypeScript/React code

## 🚀 Usage in Lovable

Once configured, use hashtags in your Lovable prompts:

```
"#PRODUCTPAGE for my inventory management system"
"#LISTINGPAGE for customer search with filters"
"#DASHBOARD for sales metrics and KPIs"
"#CREATEFLOW for product onboarding wizard"
```

Lovable will load the template and customize it based on your specific requirements.

## 🎯 Features

### ProductDetailPage
- 3 main tabs (Attributes, Assets, Relationships)
- Right panel with 3 modes (Workflows, Syndication, Variants)
- Dual view modes (List, Grid/Tile)
- Recent History modal
- 13 screen variations
- Full state management (21 variables)

### ProductListingPage
- Search & advanced filters
- Bulk selection & actions
- Link Recipients modal
- Bulk Publish workflow (9 steps)
- Success/error/partial states
- 16 screen variations

### DashboardPage
- Widget system (add/remove/edit)
- 9 widget types
- Dual tabs per widget (Actions/Info)
- Data wells with metrics
- Edit mode with recipient selector
- 14 screen variations

### CreateFlowPage
- 5-step wizard navigation
- Assets grid/list toggle
- Search & type filtering
- Selection container sidebar
- Bulk selection
- 10 screen variations

## 🏗️ Technical Details

- **Framework:** React with TypeScript
- **Components:** Import from `@syndigo/design-system`
- **State Management:** React hooks (useState, useEffect, useCallback)
- **Design Tokens:** CSS variables (`--color-*`, `--spacing-*`)
- **Type Safety:** Full TypeScript interfaces for all data structures

## 📋 Component Coverage

All 31 Brand PXM components:

**Navigation & Layout:** SideNav, TopNavigation, PageHeader, RightPanel, ProductPanel

**Forms & Input:** AttributeForm, Button, ButtonGroup, SearchField, SelectField, Pill, Upload, TextField, Checkbox

**Data Display:** Table, DataWell, StatusIndicator, Thumbnail, Avatar, CountIndicator, Card

**Feedback & States:** Toast, Spinner, EmptyState, Modal, Tooltip

**Advanced:** Text, Logo, ComparisonView, Stepper, ProgressBar, Switcher, TabGroup

## 🎨 Figma Sources

All templates verified against official Figma designs:

- **ProductDetailPage:** [EHfbExBkFcoutNbRjS6xfZ](https://www.figma.com/design/EHfbExBkFcoutNbRjS6xfZ/)
- **ProductListingPage:** [JUzb8yCFJza1YOZWiXQgfB](https://www.figma.com/design/JUzb8yCFJza1YOZWiXQgfB/)
- **DashboardPage:** [spfuuTec0tcm4KuksW7hYs](https://www.figma.com/design/spfuuTec0tcm4KuksW7hYs/)
- **CreateFlowPage:** [yY18I2R7N11FqjFZasY86T](https://www.figma.com/design/yY18I2R7N11FqjFZasY86T/)

## 🔧 Lovable Configuration

1. **Connect this repository** to your Lovable project
2. **Map hashtags** in Lovable settings:
   - `#PRODUCTPAGE` → `templates/ProductDetailPage.tsx`
   - `#LISTINGPAGE` → `templates/ProductListingPage.tsx`
   - `#DASHBOARD` → `templates/DashboardPage.tsx`
   - `#CREATEFLOW` → `templates/CreateFlowPage.tsx`
3. **Test** with example prompts

## 📊 Statistics

- **Total Templates:** 4
- **Total Lines:** 3,799
- **Unique Components:** 31
- **State Variables:** 94
- **Screen Variations:** 53
- **TypeScript Interfaces:** 32

## 👥 Credits

**Created by:** Fess (Gideon Awolesi) & Claude Sonnet 4.5  
**Organization:** Syndigo  
**Date:** April 2026  
**Purpose:** AI-assisted Brand PXM interface generation

## 📄 License

Internal use - Syndigo Design System Team

---

For detailed component documentation, see [templates/README.md](templates/README.md)
