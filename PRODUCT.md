# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML/CSS/vanilla JS (no build step). The project folder was empty and the live site (thepsalmscoffee.com, a 3dcart/Shift4Shop store) blocks automated access, so a framework would add weight with no incumbent to match. Fast, deployable to any static host.

## Users

Locals in and around Hemby Bridge, North Carolina, looking for a calm, faith-based café for a morning coffee, a matcha, or a place to sit and read; Christians seeking a café that shares their values; first-time visitors checking the menu, hours and location on a phone before coming in.

## Product Purpose

The website for Psalms Coffee, an independent, faith-based specialty café. It must make the brand feel premium, show the signature drinks, and get visitors through the door: menu, story and (once confirmed) location and hours.

## Positioning

A faith-rooted café named for the Psalms; its feature drinks (currently the Be Mine menu) are paired on the site with a psalm each. Faith is the brand, not a footnote.

## Operating Context

Visitors order at the counter; an online order page exists at thepsalmscoffee.com/order-now-page (not linked from this concept at the client's request).

## Capabilities and Constraints

- Location: Hemby Bridge, North Carolina (printed on the café's cups, from client-supplied photos). An earlier draft wrongly used a Fontana, CA listing for a different "Psalms Coffee"; all of that was removed on 2026-12-05.
- Street address: 5904 Indian Trail Fairview Rd, Indian Trail, NC 28079 (from a FIT4MOM South Charlotte event listing; confirmed by the client on 2026-12-05). Shown in the hero, mobile drawer, Visit section (with map and directions) and footer.
- Opening hours: NOT YET KNOWN. The Visit section says they will be posted soon; the live open/closed status stays off until the owner confirms them.
- Amenities (parking, seating, takeout, music): unknown. Do not state any.
- Phone and email: not found in public sources. Not displayed.
- Online ordering URL: unknown. The site exposes an `order` link only when one is configured.

## Languages

Romanian is the main language (static HTML, `lang="ro"`); English is second, switched by the RO / EN control in the header and the mobile drawer. The choice is saved in localStorage (`psalms-lang`); `?lang=en` or `?lang=ro` in the URL opens a language directly. Strings live in `js/i18n.js` (keys referenced by `data-i18n` / `data-i18n-alt` / `data-i18n-aria-label` / `data-i18n-title`). Scripture: Cornilescu (RO), King James Version (EN). Named drinks (Be Mine items, Americano, Latte, Cookie Butter Latte and similar) keep their English names in both languages; generic items are translated.

## Brand Commitments

- Status: unofficial redesign concept by AURORA STUDIO, not affiliated with or endorsed by Psalms Coffee. The footer carries this disclaimer; the page is `noindex, nofollow`, with no canonical, og:url or business structured data pointing at the café's real domain. Keep it that way unless the café adopts the site.

- Name: Psalms Coffee. Instagram: @_psalmscoffee.
- Christian identity: scripture is quoted from the King James Version (public domain).
- Visual direction pinned by the client: Dark Luxury; espresso brown, deep black, warm ivory, muted antique gold; editorial typography; cinematic photography; alternating dark and light sections.

## Evidence on Hand

- Official menu and prices: supplied by the owner (2026-12-05), copied from the order page. Categories: Be Mine (feature menu, 5), Coffee (14), Non-Coffee (12), Pastry (9), Kids (5), Retail (7). "Cup of Water" and "Tote Bag" have no listed price. The menu has no item descriptions; the short lines on the five Be Mine drinks are written from their names only.
- Online ordering: https://thepsalmscoffee.com/order-now-page#menu (ORDER_URL in js/main.js).
- NOT available: founder story, founding date, testimonials. These must not be fabricated.
- Photography: Unsplash stock (hotlinked from images.unsplash.com) standing in for real product photography.

## Product Principles

1. Faith is the brand's backbone, so present it with reverence, never as a gimmick.
2. Get people in the door: hours, address and directions are never more than one tap away.
3. Never invent facts: prices, history and claims come from the owner.
4. Calm over spectacle: the room is peaceful and the site should feel the same.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard navigation, reduced motion, readable on small phones outdoors.
