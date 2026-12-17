# [WIP] OpenNP6

OpenNP6 is an open-source, browser-based training simulator for McDonald's NewPOS 6 (NP6), focused on the **New Zealand** register layout and crew order-taking workflow.

Originally created by CJ Sandall (`ItsHammy/OpenNP6`, `cjs.nz`), and expanded in this fork with modular data-driven screens, authentic NZ POS mechanics, Grill/Tender workflows, and a Practice Drill mode.

## Quick Start
No build step or server required: open `index.html` or `tool.html` directly in any modern browser (or serve locally with `python -m http.server 8000`).

## Implemented Features
* **NZ Category & Sub-Menu Screens:** `Lunch`, `Breakfast`, `Chicken`, `McCafé`, `Drinks`, `Desserts`, `Condiments`, `Local Store Menu`, `Happy Meal`, `Dinner Box`, `Wraps & Salads`, `Hunger Buster`, `Gourmet Menu`, `Frozen Drinks`, `McFloats`, `Shakes`, `Trials`, `McDelivery Deals`, and `Side Choice`.
* **Authentic NP6 Order Mechanics:**
  * **Pre-modifier Size Hold:** Tapping `Value` / `Mini` / `Small` / `Medium` / `Large` holds the size for your next item/meal without mutating existing lines, and updates `SHOW PRICES` dynamically.
  * **Meal Flow:** `Size` + burger rings a meal (auto-defaulting breakfast meals to `Hash Brown`), or convert/strip lines via `Make Meal` / `Remove Meal` and `Side Choice`.
  * **2nd-Void Manager Authorization:** 1st void is free; 2nd+ void prompts a Manager PIN (`1234`) or `Training Swipe`. `Clear Choice` clears meal drinks without triggering a void.
* **Grill & Tender Screens:** Top-right `Grill` button (`NO`, `EXTRA`, `LIGHT`, `ONLY`, `ON SIDE`, `SUB`, `PLAIN`, `CLEAR`) and `Eat In Total` / `Take Out Total` → Cash (`Exact`, `$1`–`$50`, coins, numpad cents) & `EFTPOS` change calculation.
* **Practice Drill Mode:** Toggle `Practice Drill` in the top bar for randomized NZ customer orders with accuracy grading and `< 30s` speed feedback.

## Modular Architecture
```text
assets/
├── core/    # State, pricing math, clock, order actions, practice drill engine
├── ui/      # Dynamic grid renderer, receipt panel, modals, button flash
├── data/    # Screen & menu button definitions (easy to recalibrate prices/layouts)
└── styles/  # Split CSS (base, grid, modals)
scripts/
└── verify_assets.py   # Checks that all referenced resources/ paths exist
```

## Resource & License Information
* Licensed under **GPL-3.0** (`LICENSE`).
* Button icons in `resources/POS_Images/` are sourced from CJ Sandall's `ItsHammy/OpenNP6` repository (originally borrowed from an older AU MeTime training build alongside custom POS images).
* This project is not affiliated with McDonald's Restaurants Limited. Prices and menu layouts are training approximations and can be recalibrated in `assets/data/`.
