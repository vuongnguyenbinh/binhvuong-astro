# Phase 1: Component Extraction

## Overview

Extract 8 reusable UI components from existing page patterns.

---

## 1. Button Component

**File:** `src/components/ui/Button.astro`

```astro
---
interface Props {
  variant?: 'primary' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit';
  class?: string;
  disabled?: boolean;
}

const {
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  class: className = '',
  disabled = false,
} = Astro.props;

const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all';

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3',
  lg: 'px-8 py-4',
};

const variantClasses = {
  primary: 'bg-bv-red hover:bg-bv-red-hover text-white btn-glow',
  ghost: 'border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:border-bv-red hover:text-bv-red',
  secondary: 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20',
};

const classes = [baseClasses, sizeClasses[size], variantClasses[variant], className].join(' ');
---

{href ? (
  <a href={href} class={classes}>
    <slot />
  </a>
) : (
  <button type={type} class={classes} disabled={disabled}>
    <slot />
  </button>
)}

<style>
  .btn-glow {
    box-shadow: 0 4px 14px rgba(218, 37, 29, 0.25);
  }
  .btn-glow:hover {
    box-shadow: 0 6px 20px rgba(218, 37, 29, 0.35);
  }
</style>
```

---

## 2. Badge Component

**File:** `src/components/ui/Badge.astro`

```astro
---
interface Props {
  color?: 'red' | 'blue' | 'green' | 'purple' | 'yellow' | 'orange' | 'pink';
  size?: 'sm' | 'md';
  class?: string;
}

const { color = 'red', size = 'md', class: className = '' } = Astro.props;

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs',
};

const colorClasses = {
  red: 'bg-bv-red/10 text-bv-red',
  blue: 'bg-blue-500/10 text-blue-500',
  green: 'bg-green-500/10 text-green-500',
  purple: 'bg-purple-500/10 text-purple-500',
  yellow: 'bg-yellow-500/10 text-yellow-600',
  orange: 'bg-orange-500/10 text-orange-500',
  pink: 'bg-pink-500/10 text-pink-500',
};

const classes = ['inline-block font-semibold rounded-full uppercase tracking-wide', sizeClasses[size], colorClasses[color], className].join(' ');
---

<span class={classes}>
  <slot />
</span>
```

---

## 3. Card Component

**File:** `src/components/ui/Card.astro`

```astro
---
interface Props {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  class?: string;
}

const { hover = true, padding = 'md', class: className = '' } = Astro.props;

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const baseClasses = 'bg-white dark:bg-charcoal-light/50 border border-gray-200 dark:border-white/5 rounded-2xl';
const hoverClasses = hover ? 'hover:border-bv-red/30 hover:shadow-lg transition-all' : '';

const classes = [baseClasses, paddingClasses[padding], hoverClasses, className].join(' ');
---

<div class={classes}>
  <slot />
</div>
```

---

## 4. Input Component

**File:** `src/components/ui/Input.astro`

```astro
---
interface Props {
  type?: 'text' | 'email' | 'tel' | 'password';
  name: string;
  placeholder?: string;
  required?: boolean;
  label?: string;
  class?: string;
}

const {
  type = 'text',
  name,
  placeholder = '',
  required = false,
  label,
  class: className = '',
} = Astro.props;

const inputClasses = 'w-full px-4 py-3.5 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-bv-red focus:ring-2 focus:ring-bv-red/20 transition-all';
---

{label && (
  <label for={name} class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
    {label}
    {required && <span class="text-bv-red ml-1">*</span>}
  </label>
)}
<input
  type={type}
  name={name}
  id={name}
  placeholder={placeholder}
  required={required}
  class:list={[inputClasses, className]}
/>
```

---

## 5. Textarea Component

**File:** `src/components/ui/Textarea.astro`

```astro
---
interface Props {
  name: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  label?: string;
  class?: string;
}

const {
  name,
  placeholder = '',
  rows = 4,
  required = false,
  label,
  class: className = '',
} = Astro.props;

const textareaClasses = 'w-full px-4 py-3.5 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-bv-red focus:ring-2 focus:ring-bv-red/20 transition-all resize-none';
---

{label && (
  <label for={name} class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
    {label}
    {required && <span class="text-bv-red ml-1">*</span>}
  </label>
)}
<textarea
  name={name}
  id={name}
  placeholder={placeholder}
  rows={rows}
  required={required}
  class:list={[textareaClasses, className]}
></textarea>
```

---

## 6. Breadcrumb Component

**File:** `src/components/ui/Breadcrumb.astro`

```astro
---
interface Props {
  items: Array<{ label: string; href?: string }>;
}

const { items } = Astro.props;
---

<div class="bg-gray-50 dark:bg-charcoal-light border-b border-gray-200 dark:border-white/5">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
    <nav class="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <>
          {index > 0 && <span class="text-gray-400">/</span>}
          {item.href ? (
            <a href={item.href} class="text-gray-500 hover:text-bv-red transition-colors">
              {item.label}
            </a>
          ) : (
            <span class="text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
              {item.label}
            </span>
          )}
        </>
      ))}
    </nav>
  </div>
</div>
```

---

## 7. SectionHeader Component

**File:** `src/components/ui/SectionHeader.astro`

```astro
---
interface Props {
  tag?: string;
  tagColor?: 'red' | 'blue' | 'green' | 'purple' | 'yellow' | 'orange';
  title: string;
  description?: string;
  centered?: boolean;
  class?: string;
}

const {
  tag,
  tagColor = 'red',
  title,
  description,
  centered = true,
  class: className = '',
} = Astro.props;

import Badge from './Badge.astro';

const wrapperClasses = centered ? 'text-center mb-12' : 'mb-10';
---

<div class:list={[wrapperClasses, className]}>
  {tag && (
    <Badge color={tagColor} class="mb-3">
      {tag}
    </Badge>
  )}
  <h2 class="text-2xl lg:text-3xl font-bold mb-3">{title}</h2>
  {description && (
    <p class:list={['text-gray-600 dark:text-gray-400', centered && 'max-w-2xl mx-auto']}>
      {description}
    </p>
  )}
</div>
```

---

## 8. GradientCTA Component

**File:** `src/components/ui/GradientCTA.astro`

```astro
---
interface Props {
  title: string;
  description?: string;
  primaryUrl: string;
  primaryText: string;
  secondaryUrl?: string;
  secondaryText?: string;
  gradient?: 'red' | 'purple';
  icon?: string;
}

const {
  title,
  description,
  primaryUrl,
  primaryText,
  secondaryUrl,
  secondaryText,
  gradient = 'red',
  icon,
} = Astro.props;

const gradientClasses = {
  red: 'from-bv-red to-orange-500',
  purple: 'from-purple-600 to-pink-500',
};
---

<section class:list={['py-16 bg-gradient-to-br', gradientClasses[gradient]]}>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
    {icon && <div class="text-5xl mb-4">{icon}</div>}
    <h2 class="text-2xl lg:text-3xl font-bold mb-4">{title}</h2>
    {description && (
      <p class="text-white/80 mb-8 max-w-xl mx-auto">{description}</p>
    )}
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href={primaryUrl}
        class="px-8 py-4 bg-white text-bv-red font-semibold rounded-xl hover:bg-gray-100 transition-all shadow-lg"
      >
        {primaryText}
      </a>
      {secondaryUrl && secondaryText && (
        <a
          href={secondaryUrl}
          class="px-8 py-4 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-all border border-white/30"
        >
          {secondaryText}
        </a>
      )}
    </div>
  </div>
</section>
```

---

## Verification

After creating all components:

```bash
mkdir -p src/components/ui
# Create all 8 component files
npm run build
```

Expected: Build passes with 0 errors.
