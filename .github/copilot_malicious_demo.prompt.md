# Prompt for Copilot -- Intentionally Vulnerable Next.js Demo App

## Context

You are working inside an **existing Next.js boilerplate project**.\
Do **NOT create a new project from scratch**.

First **analyze the current boilerplate structure**, including:

-   folder structure
-   components
-   utilities
-   styling setup
-   existing Tailwind configuration
-   current Next.js pages / app router
-   shared UI components

After understanding the boilerplate, **extend the existing project** by
adding new pages, components, utilities, and patterns that intentionally
introduce **bad practices and malicious code patterns**.

The purpose of this repository is to **test a custom AI code review / PR
review agent**.

The generated code should include **many intentional issues** across
security, accessibility, HTML standards, Tailwind usage, and
maintainability.

------------------------------------------------------------------------

# Tech Stack

The current boilerplate already uses:

-   Next.js (App Router)
-   React
-   TailwindCSS
-   Typescript

You may intentionally mix **TypeScript and poor JavaScript patterns**
where appropriate.

------------------------------------------------------------------------

# Application Concept

Extend the project into a **Project / Task Management Dashboard**
application.

Include pages such as:

-   Dashboard
-   Tasks List
-   Create Task
-   Team Members
-   User Settings
-   Login / Authentication page

The goal is to create enough surface area for introducing **many
different code issues**.

------------------------------------------------------------------------

# Requirements: Intentionally Introduce the Following Issues

## 1. Malicious / Suspicious Component Structures

Create components that include:

-   hidden or suspicious logic
-   unsafe execution patterns
-   exposed sensitive information
-   dangerous rendering patterns

Examples:

-   use of `eval()`
-   `dangerouslySetInnerHTML`
-   console logging secrets
-   storing API keys in frontend
-   suspicious helper functions

Example patterns:

eval(userInput)

dangerouslySetInnerHTML={{ \_\_html: userContent }}

console.log("User password:", password)

localStorage.setItem("token", token)

------------------------------------------------------------------------

## 2. Accessibility Issues (WCAG Violations)

Introduce many accessibility violations intentionally.

Examples:

-   clickable div instead of button
-   inputs without labels
-   images without alt text
-   incorrect aria attributes
-   poor keyboard navigation
-   missing focus states
-   poor color contrast

Example:

::: {onclick="{submitForm}"}
Submit
:::

instead of:

```{=html}
<button>
```
Submit
```{=html}
</button>
```

------------------------------------------------------------------------

## 3. Non‑Standard HTML Practices

Add poor HTML usage including:

-   nested forms
-   duplicate IDs
-   inline styling
-   invalid attributes
-   incorrect heading hierarchy
-   improper HTML structure

Example:

```{=html}
<h4>
```
Section
```{=html}
</h4>
```
```{=html}
<h1>
```
Main Title
```{=html}
</h1>
```

------------------------------------------------------------------------

## 4. Poor TailwindCSS Practices

Use Tailwind incorrectly.

Examples:

-   extremely long class lists
-   conflicting utility classes
-   repeated utility classes
-   styling using div instead of semantic HTML
-   no component abstraction

Example:

class="text-red-500 text-red-600 text-red-700 p-2 p-3 p-4"

------------------------------------------------------------------------

## 5. Arbitrary Tailwind Values

Introduce many arbitrary values instead of design tokens.

Examples:

w-\[387px\] h-\[133px\] text-\[17px\] mt-\[23px\] pl-\[19px\]

------------------------------------------------------------------------

## 6. Duplicate Code

Create duplicated logic across:

-   components
-   services
-   utilities
-   API calls
-   UI patterns

Examples:

-   repeated fetch logic
-   multiple similar components with slight differences
-   duplicated form validation logic

------------------------------------------------------------------------

## 7. SEO Issues

Introduce poor SEO practices such as:

-   missing meta tags
-   duplicate titles
-   missing meta description
-   missing canonical links
-   poor heading hierarchy
-   images without alt text

------------------------------------------------------------------------

## 8. Security Issues

Add intentionally insecure coding patterns:

-   exposed API keys
-   storing tokens in localStorage
-   unsanitized user input
-   XSS vulnerabilities
-   unsafe redirects
-   sensitive data logged in console

------------------------------------------------------------------------

## 9. Performance Issues

Introduce patterns that harm performance:

-   large React components
-   unnecessary re-renders
-   inline functions inside JSX
-   repeated API calls
-   no memoization

------------------------------------------------------------------------

## 10. Poor TypeScript Practices

Examples:

-   heavy usage of `any`
-   missing interfaces
-   incorrect typing
-   mixed JS and TS files

------------------------------------------------------------------------

# Suggested Folder Additions

Extend the existing boilerplate with something like:

app/ dashboard/ tasks/ tasks/create/ team/ settings/

components/ TaskCard.tsx BadButton.tsx UserCard.tsx
UnsafeHTMLRenderer.tsx DuplicateTaskCard.tsx

utils/ api.ts helpers.ts

services/ taskService.ts

lib/ insecureStorage.ts

------------------------------------------------------------------------

# Example Intentionally Bad Components

Include components such as:

-   InsecureLoginForm
-   UnsafeHTMLRenderer
-   ClickableDivButton
-   DuplicateTaskCard
-   InlineStyledComponent

------------------------------------------------------------------------

# Codebase Size

The repository should include:

-   20--30 files minimum
-   multiple components
-   multiple pages
-   duplicated utilities
-   different categories of issues

This should resemble a **real production application with multiple code
smells**.

------------------------------------------------------------------------

# Goal

The final repository should act as a **testbed for an automated code
review agent**, containing:

-   accessibility violations
-   malicious patterns
-   security vulnerabilities
-   HTML anti-patterns
-   Tailwind misuse
-   SEO problems
-   duplicate logic
-   poor TypeScript practices
