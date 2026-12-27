# Design spec

**Idea:** the page is an invitation to talk, so the email address is the picture. It runs the full width of the page at any screen size. Everything else stays at reading size.

## Layout

```
I'm Nikodem Wrona, a software
engineer building AI tools for schools.

This page is the short version. ...

wronanikodem@gmail.com      <- full width
Copy email  LinkedIn  GitHub

Work                    Ask me about
Schoolhub  2025 to now  Getting AI to cite its sources
...                     ...
```

One column below 760px. Maximum width 1120px.

## Type

Schibsted Grotesk, one variable file served from the site. It was drawn for a Scandinavian news publisher, which suits work made for Nordic schools, and it stays clear at both 17px and 90px.

| Use | Size | Weight |
|-----|------|--------|
| Email | Scales with page width | 600 |
| Heading | 28 to 44px | 500 |
| Text | 17px | 400 |
| Section and company names | 17px | 650 |

## Color

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `paper` | `#ffffff` | `#000000` | Background |
| `ink` | `#000000` | `#ffffff` | Text and links |
| `muted` | `#666666` | `#999999` | Roles and years |

## Behavior

- Links are underlined, and the line thickens on hover.
- "Copy email" appears only when scripts run. The address is a normal email link without them.
