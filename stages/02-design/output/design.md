# Design spec

**Idea:** a well-set introduction. The heading says who Nikodem is, the work backs it up, and contact sits beside it at reading size.

## Layout

```
I'm Nikodem Wrona. I build AI tools
for teachers and students.

I've worked in software since 2018 ...

Work                    Get in touch
Schoolhub               Want to know more? ...
Founding engineer ...   wronanikodem@gmail.com
...                     LinkedIn
                        GitHub
```

One column below 760px, with contact last. Maximum width 1120px.

## Type

Schibsted Grotesk, one variable file served from the site.

| Use | Size | Weight |
|-----|------|--------|
| Heading | 28 to 44px | 500 |
| Section names | 22px | 650 |
| Company names | 17px | 650 |
| Text and contact details | 17px | 400 |

## Color

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `paper` | `#ffffff` | `#000000` | Background |
| `ink` | `#000000` | `#ffffff` | Text and links |
| `muted` | `#666666` | `#999999` | Roles and years |

## Behavior

- Links are underlined, and the line thickens on hover.
- No scripts.
