# Setup Checklist - Brand PXM Templates in Lovable

**Complete these steps to enable template usage in your Lovable project**

---

## ✅ Step 1: Verify GitHub Connection

**Status:** Should already be done

- [ ] Repository connected to Lovable: `Unicodar/lovable-brand-pxm-templates`
- [ ] Templates directory set: `/templates/`
- [ ] Files visible in Lovable file explorer

**How to verify:**
1. Open Lovable project settings
2. Go to Integrations → GitHub
3. Confirm repository is connected
4. Check file tree shows `templates/` folder with 4 .tsx files

---

## ✅ Step 2: Add Custom Instructions to Lovable

**Status:** ⚠️ ACTION REQUIRED

Copy the entire content of `LOVABLE-INSTRUCTIONS.md` into your Lovable project custom instructions.

**Steps:**
1. Open Lovable project
2. Go to **Settings** → **Custom Instructions** (or similar section)
3. **Copy everything from `LOVABLE-INSTRUCTIONS.md`**
4. **Paste into the Custom Instructions field**
5. Save

**What this does:**
- Tells Lovable AI about the 4 available templates
- Explains when to use each template
- Defines hashtag triggers (#PRODUCTPAGE, etc.)
- Sets quality standards for template usage

**Important:** This is the CRITICAL step. Without this, Lovable won't know the templates exist or how to use them.

---

## ✅ Step 3: Share User Guide with Team

**Status:** ⚠️ ACTION REQUIRED

Share `USER-GUIDE.md` with anyone who will use Lovable to build interfaces.

**Distribution options:**
- Add to project documentation
- Post in team Slack/Teams channel
- Add to internal wiki
- Email to team members
- Include in onboarding materials

**What it covers:**
- How to request templates using hashtags
- What each template provides
- Example usage patterns
- Tips for best results

---

## ✅ Step 4: Test Each Template

**Status:** ⚠️ ACTION REQUIRED

Test all 4 templates to ensure they work correctly in Lovable.

### Test 1: ProductDetailPage
**In Lovable chat, type:**
```
#PRODUCTPAGE for customer records with info, orders, and notes tabs
```

**Expected result:**
- Lovable loads `templates/ProductDetailPage.tsx`
- Customizes for "customer records"
- Renames tabs to Info, Orders, Notes
- Changes data model from Product to Customer
- Generates working code

**Verify:**
- [ ] Code compiles without errors
- [ ] All Syndigo components render
- [ ] Tabs switch correctly
- [ ] Layout matches expected structure

---

### Test 2: ProductListingPage
**In Lovable chat, type:**
```
#LISTINGPAGE for orders with filters for status and date
```

**Expected result:**
- Lovable loads `templates/ProductListingPage.tsx`
- Customizes for "orders"
- Adds Status and Date filters
- Changes table columns for order data
- Generates working code

**Verify:**
- [ ] Code compiles without errors
- [ ] Search bar works
- [ ] Filters render
- [ ] Table displays data
- [ ] Bulk actions available

---

### Test 3: DashboardPage
**In Lovable chat, type:**
```
#DASHBOARD for sales metrics with revenue and pipeline widgets
```

**Expected result:**
- Lovable loads `templates/DashboardPage.tsx`
- Customizes for "sales metrics"
- Configures Revenue and Pipeline widgets
- Generates working code

**Verify:**
- [ ] Code compiles without errors
- [ ] Widgets render in grid
- [ ] Add widget modal works
- [ ] Data wells show metrics
- [ ] Edit mode functional

---

### Test 4: CreateFlowPage
**In Lovable chat, type:**
```
#CREATEFLOW for product setup with 4 steps
```

**Expected result:**
- Lovable loads `templates/CreateFlowPage.tsx`
- Customizes for "product setup"
- Configures 4-step wizard
- Generates working code

**Verify:**
- [ ] Code compiles without errors
- [ ] Stepper navigation works
- [ ] Next/Previous buttons work
- [ ] Each step renders correctly
- [ ] Summary step shows all data

---

## ✅ Step 5: Document Internal Hashtags

**Status:** ⚠️ ACTION REQUIRED (OPTIONAL)

Create a quick reference for your team showing available hashtags.

**Example internal documentation:**

```markdown
# Lovable Template Quick Reference

Use these hashtags to quickly generate UI:

- `#PRODUCTPAGE` - Detail/edit pages with tabs
- `#LISTINGPAGE` - Search/list pages with filters
- `#DASHBOARD` - Dashboard with widgets
- `#CREATEFLOW` - Multi-step wizards

Example usage:
- "#PRODUCTPAGE for customer management"
- "#LISTINGPAGE for order search"
- "#DASHBOARD for sales team"
- "#CREATEFLOW for onboarding"
```

**Where to document:**
- Team wiki
- Slack channel topic/pins
- README in Lovable project
- Onboarding materials

---

## ✅ Step 6: Train Team (Optional but Recommended)

**Status:** OPTIONAL

Hold a quick training session to show team how to use templates.

**Agenda (15-20 minutes):**
1. **Demo the 4 templates** (5 min)
   - Show what each template looks like
   - Explain when to use each one

2. **Live demonstration** (5 min)
   - Use Lovable to request a template
   - Show how Lovable customizes it
   - Make modifications to the generated code

3. **Practice exercise** (5 min)
   - Have team members try requesting templates
   - Answer questions

4. **Share resources** (2 min)
   - Send link to USER-GUIDE.md
   - Share hashtag quick reference

---

## ✅ Step 7: Monitor Usage & Gather Feedback

**Status:** ONGOING

Track how templates are being used and gather feedback.

**Things to monitor:**
- Which templates are used most?
- What customizations are commonly requested?
- Are there patterns that need new templates?
- Any issues or bugs reported?

**Feedback questions:**
- "Is the template helping you build faster?"
- "What features are you commonly adding/removing?"
- "What new templates would be useful?"
- "Are the hashtags intuitive?"

---

## Troubleshooting

### Issue: Lovable doesn't recognize hashtag
**Solution:**
- Verify custom instructions are added (Step 2)
- Try describing the pattern instead: "Create a product detail page"
- Check GitHub connection is active

### Issue: Template loads but has errors
**Solution:**
- Verify Syndigo design system is configured in Lovable
- Check `@syndigo/design-system` import path is correct
- Review Lovable console for specific errors

### Issue: Customization doesn't match request
**Solution:**
- Be more specific in your request
- Provide examples of expected data structure
- Request modifications after initial generation

### Issue: Components don't render
**Solution:**
- Ensure Syndigo Brand PXM design system is installed
- Verify design tokens/CSS are loaded
- Check component imports are correct

---

## Success Metrics

You'll know the templates are working well when:

✅ **Speed:** Developers get working UIs in minutes instead of hours
✅ **Consistency:** All UIs use Syndigo Brand PXM components correctly
✅ **Quality:** Generated code is production-ready
✅ **Adoption:** Team regularly uses hashtags to request templates
✅ **Satisfaction:** Developers report templates save them time

---

## Next Steps After Setup

Once templates are working:

1. **Build a component library example** - Show team how templates can be further customized
2. **Create domain-specific variants** - Fork templates for specific use cases
3. **Document common patterns** - Share best practices for template usage
4. **Add more templates** - Create templates for other common patterns
5. **Integrate with design system** - Ensure templates stay in sync with DS updates

---

## Quick Start Checklist

- [ ] GitHub repo connected to Lovable
- [ ] Custom instructions added to Lovable (LOVABLE-INSTRUCTIONS.md)
- [ ] Team has access to USER-GUIDE.md
- [ ] All 4 templates tested and working
- [ ] Team trained on usage (optional)
- [ ] Internal documentation created
- [ ] Feedback mechanism in place

---

**Questions?** Review USER-GUIDE.md or reach out to Fess (Gideon Awolesi) - Design Engineer, Syndigo
