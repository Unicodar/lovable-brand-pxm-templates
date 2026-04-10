# Lovable Setup Guide - Where to Put What

**Understanding Lovable's knowledge structure and how to configure Brand PXM templates**

---

## Lovable Knowledge Structure

Lovable has two levels of custom instructions:

### 1. **Workspace Knowledge** (Company-wide)
- Shared across ALL projects in your Lovable workspace
- Available to every team member
- Use for: Company-wide standards, shared templates, common patterns
- **Location in Lovable:** Settings → Workspace → Custom Instructions (or similar)

### 2. **Project Knowledge** (Project-specific)
- Specific to ONE project
- Only available in that project
- Use for: Project-specific rules, customizations, workflows
- **Location in Lovable:** Project Settings → Custom Instructions

---

## What Goes Where

### PUT IN WORKSPACE KNOWLEDGE ✅

**File to use:** `WORKSPACE-KNOWLEDGE.md`  
**Link:** https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/WORKSPACE-KNOWLEDGE.md

**Why:** This makes templates available to ALL projects across the company. Any team member working on any project can use `#PRODUCTPAGE`, `#LISTINGPAGE`, `#DASHBOARD`, or `#CREATEFLOW`.

**What it contains:**
- Description of all 4 templates
- When to use each template
- What components each template includes
- Figma source links
- How AI should recognize and use templates
- Template modification rules
- Integration with design system workflow

**Steps:**
1. Open Lovable workspace settings (admin access required)
2. Find "Workspace Custom Instructions" or similar section
3. **Copy ENTIRE content of `WORKSPACE-KNOWLEDGE.md`**
4. Paste into workspace instructions field
5. Save

**Result:** Every project in your workspace can now use templates via hashtags.

---

### PUT IN PROJECT KNOWLEDGE ✅

**File to use:** `PROJECT-KNOWLEDGE.md`  
**Link:** https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/PROJECT-KNOWLEDGE.md

**Why:** This combines your existing Syndigo Design System Enforcer rules WITH template-first workflow for THIS specific project.

**What it contains:**
- Template recognition phase (BEFORE component mapping)
- Template workflow (when template is used)
- Existing component mapping workflow (when building from scratch)
- Decision tree (template vs. from scratch)
- All your existing DS Enforcer rules
- Updated success criteria

**Steps:**
1. Open your Lovable project settings
2. Find "Project Custom Instructions" or "Custom Instructions"
3. **REPLACE your current instructions with `PROJECT-KNOWLEDGE.md`**
4. Save

**Important:** This REPLACES your current Syndigo Design System Enforcer instructions because it includes everything from v2.0 PLUS the template workflow.

---

## Current vs. New Instructions

### What You Have Now (Current)
```
Project: Syndigo Design System Enforcer v2.0
- 55 components listed
- Component mapping workflow (Steps 1A-1E)
- Validation gates
- Error recovery
```

### What You'll Have After Setup

**Workspace (new):**
```
+ Brand PXM Templates (4 templates)
+ Template usage guidelines
+ When to use templates
```

**Project (updated):**
```
Phase 0: Template Recognition (NEW)
  ↓ No match
Phase 1: Component Mapping (EXISTING)
  ↓
Same DS Enforcer workflow you already have
```

---

## Complete Setup Steps

### Step 1: Workspace Knowledge (Company-wide)

1. **Access workspace settings**
   - In Lovable, go to top-level workspace settings
   - Requires workspace admin/owner permissions

2. **Add workspace instructions**
   - Navigate to "Custom Instructions" or "Workspace Knowledge"
   - Open: https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/WORKSPACE-KNOWLEDGE.md
   - Select all (Cmd/Ctrl+A), copy (Cmd/Ctrl+C)
   - Paste into workspace instructions field
   - Save

3. **Verify**
   - Create a test message in ANY project: "#PRODUCTPAGE test"
   - Lovable should recognize the hashtag

---

### Step 2: Project Knowledge (This project)

1. **Access project settings**
   - In your current Lovable project
   - Go to Project Settings → Custom Instructions

2. **Replace current instructions**
   - Open: https://github.com/Unicodar/lovable-brand-pxm-templates/blob/main/PROJECT-KNOWLEDGE.md
   - Select all (Cmd/Ctrl+A), copy (Cmd/Ctrl+C)
   - **Replace entire current instructions** (your DS Enforcer v2.0)
   - Paste new content
   - Save

3. **What you're replacing:**
   - Old: Syndigo Design System Enforcer v2.0
   - New: Syndigo Design System Enforcer v3.0 (with Templates)

4. **What's preserved:**
   - All 55 components
   - Component mapping workflow
   - Validation rules
   - Error recovery
   - Permission gates

5. **What's added:**
   - Template recognition phase
   - Template workflow
   - Decision tree (template vs. from scratch)

---

### Step 3: Test Each Level

#### Test Workspace Knowledge (Templates)

In ANY project in your workspace, type:

```
#PRODUCTPAGE test
```

**Expected response:**
```
"Using Product Detail template (31 components).
Customizations needed:
1. Data model: Product → [your domain]
2. Tabs: ...
...
PROCEED?"
```

If this works, workspace knowledge is configured correctly.

#### Test Project Knowledge (DS Enforcer + Templates)

In your specific project, type:

```
"Create a simple login form"
```

**Expected response:**
```
"Reviewing 55 Syndigo components: ..."
[Lists component categories]
[Creates component mapping table]
"WAITING FOR YOUR APPROVAL"
```

If this works, project knowledge is configured correctly.

---

## How It All Works Together

### Scenario 1: User requests template (Hashtag)

```
User: "#LISTINGPAGE for orders"
```

**Flow:**
1. **Workspace Knowledge** recognizes `#LISTINGPAGE` hashtag
2. Loads template information
3. **Project Knowledge** executes template workflow
4. Delivers customized code

**AI uses:** Workspace (what template is) + Project (how to implement)

---

### Scenario 2: User describes pattern matching template

```
User: "Create a product detail page with tabs"
```

**Flow:**
1. **Project Knowledge** Phase 0: Checks if matches template
2. Recognizes "detail page with tabs" = ProductDetailPage
3. **Workspace Knowledge** provides template details
4. **Project Knowledge** suggests template to user
5. User approves
6. **Project Knowledge** executes template workflow

**AI uses:** Project (recognition) + Workspace (details) + Project (implementation)

---

### Scenario 3: Non-template request

```
User: "Create a login form"
```

**Flow:**
1. **Project Knowledge** Phase 0: No template matches
2. Proceeds to existing workflow (Step 1A: List Components)
3. Component mapping workflow executes
4. Waits for approval
5. Implements with DS components

**AI uses:** Project only (standard DS Enforcer workflow)

---

## Troubleshooting

### Issue: Lovable doesn't recognize hashtag

**Cause:** Workspace knowledge not configured

**Solution:**
1. Check workspace-level custom instructions
2. Verify WORKSPACE-KNOWLEDGE.md is pasted there
3. Check permissions (must be workspace admin)

---

### Issue: Template recognition works but implementation fails

**Cause:** Project knowledge not configured

**Solution:**
1. Check project-level custom instructions
2. Verify PROJECT-KNOWLEDGE.md is pasted there
3. Replace entire existing instructions (don't append)

---

### Issue: Component mapping doesn't work anymore

**Cause:** Project knowledge incorrectly configured

**Solution:**
1. Verify you used PROJECT-KNOWLEDGE.md (not WORKSPACE-KNOWLEDGE.md)
2. Check that entire file was copied
3. Existing DS Enforcer rules are included in PROJECT-KNOWLEDGE.md

---

### Issue: Templates work in one project but not another

**Expected behavior:** This is correct!

**Explanation:**
- Workspace Knowledge = Templates available everywhere (just definitions)
- Project Knowledge = How to use templates in THIS project

If you want templates in multiple projects:
1. Workspace Knowledge: Configure once (already done)
2. Project Knowledge: Configure per project (use PROJECT-KNOWLEDGE.md in each)

---

## Quick Reference

| What | Where | File to Use |
|------|-------|-------------|
| Template definitions (4 templates) | Workspace Instructions | WORKSPACE-KNOWLEDGE.md |
| Template + DS Enforcer workflow | Project Instructions | PROJECT-KNOWLEDGE.md |
| Your current DS Enforcer v2.0 | Project Instructions | **REPLACE with PROJECT-KNOWLEDGE.md** |

---

## Files Summary

| File | Purpose | Use It In |
|------|---------|-----------|
| **WORKSPACE-KNOWLEDGE.md** | Defines 4 templates, when to use them | Workspace Custom Instructions |
| **PROJECT-KNOWLEDGE.md** | Template workflow + DS Enforcer v3.0 | Project Custom Instructions |
| ~~LOVABLE-INSTRUCTIONS.md~~ | *(Original single-file version)* | **Don't use** (replaced by above two) |
| **USER-GUIDE.md** | End-user documentation | Share with team |
| **SETUP-CHECKLIST.md** | Testing procedures | Reference for setup |

---

## What NOT to Do

❌ Don't put PROJECT-KNOWLEDGE.md in workspace instructions (too project-specific)  
❌ Don't put WORKSPACE-KNOWLEDGE.md in project instructions (won't be shared)  
❌ Don't use LOVABLE-INSTRUCTIONS.md (it's superseded by the split files)  
❌ Don't append to existing project instructions (replace completely)  
❌ Don't skip workspace setup (templates won't work)

---

## Verification Checklist

After setup, verify both levels work:

### Workspace Level ✅
- [ ] WORKSPACE-KNOWLEDGE.md pasted in workspace instructions
- [ ] `#PRODUCTPAGE` hashtag recognized in any project
- [ ] `#LISTINGPAGE` hashtag recognized in any project
- [ ] `#DASHBOARD` hashtag recognized in any project
- [ ] `#CREATEFLOW` hashtag recognized in any project

### Project Level ✅
- [ ] PROJECT-KNOWLEDGE.md pasted in project instructions
- [ ] Current DS Enforcer instructions replaced
- [ ] Template workflow executes when hashtag used
- [ ] Component mapping still works for non-template requests
- [ ] Validation gates still enforce DS-only components

---

## Next Steps

1. ✅ Push these files to GitHub (if not done)
2. ⚠️ Configure Workspace Knowledge (WORKSPACE-KNOWLEDGE.md)
3. ⚠️ Configure Project Knowledge (PROJECT-KNOWLEDGE.md)
4. ✅ Test templates with hashtags
5. ✅ Test DS Enforcer with non-template request
6. ✅ Share USER-GUIDE.md with team

---

**Questions?**
- Workspace vs. Project confusion → Re-read "What Goes Where" section
- Templates not working → Check "Troubleshooting" section
- General setup → Follow "Complete Setup Steps" section

**Need help?** Contact Fess (Gideon Awolesi) - Design Engineer, Syndigo
