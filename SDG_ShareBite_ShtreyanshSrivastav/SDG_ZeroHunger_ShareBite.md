# CAPSTONE PROJECT REPORT

**Course:** Web Development Final Project  
**Student Name:** Shreyansh Srivastav  
**Project Name:** ShareBite  
**Selected SDG Goal:** SDG 2 - Zero Hunger  
**Submission Document ID:** SDG_ZeroHunger_ShareBite_ShreyanshSrivastav.pdf  

---

## 1. Selected SDG and Reason for Selection

### Selected SDG
**UN Sustainable Development Goal 2: Zero Hunger**

### Goal Focus
SDG 2 aims to end hunger, achieve food security, improve nutrition, and promote sustainable agriculture globally. It targets the eradication of all forms of malnutrition by 2030, ensuring access for all people—especially the poor and vulnerable—to safe, nutritious, and sufficient food all year round.

### Importance of the Issue
Hunger is a multi-dimensional crisis. Despite global agricultural capacity being sufficient to feed the entire world population, over 828 million people suffer from chronic food insecurity daily. Concurrently, approximately one-third of all food produced globally (1.3 billion tons) goes to waste or is lost. In urban environments, food wastage in hotels, restaurants, bakeries, and households is exceptionally high, while shelters and impoverished communities just miles away struggle to secure single daily meals. 

Redirecting safe, surplus food from commercial entities to vulnerable individuals is one of the fastest, most resource-efficient methods to bridge the nutritional gap, lower landfills' methane outputs, and build cohesive community support networks.

---

## 2. Problem Statement

### What is the Problem?
Millions of tons of perfectly edible food are discarded daily by food service establishments (restaurants, cafes, grocery stores, hotels) due to overproduction, minor cosmetic defects, or approaching expiration dates. At the same time, local shelters, charities, and vulnerable low-income individuals face constant shortages of food supply. There is a lack of a direct, low-friction, real-time mechanism to match surplus food donors with recipients in a hyper-local radius before the food spoils.

### Where Does This Problem Exist?
This problem is prevalent in urban and suburban commercial districts worldwide, where restaurants and food retail hubs are dense, and the administrative gap between commercial waste management and non-profit food assistance is highly disjointed.

### Who is Affected?
- **Vulnerable Populations:** Individuals experiencing homelessness, low-income families, orphans, and shelter residents who suffer from food insecurity and nutritional deficits.
- **Local Shelters & NGOs:** Non-profits that operate on tight budgets and struggle to purchase high-quality fresh produce or hot meals.
- **Food Businesses:** Restaurants and merchants who pay commercial haulers high rates for organic waste disposal and experience operational guilt from throwing away high-quality unsold food.

### Why is it Serious?
Food waste is both a moral and ecological disaster. Decomposition of wasted food in landfills releases massive amounts of methane, a greenhouse gas 25 times more potent than carbon dioxide, contributing to climate change. Nutritionally, food insecurity traps individuals in cycles of poverty, poor health, and educational underachievement.

### Consequences if Left Unresolved
If this mismatch is not resolved, urban hunger rates will continue to climb in tandem with inflation. Waste disposal costs for businesses will rise, landfills will expand, and carbon emission targets set by global climate accords will remain unreachable.

---

## 3. Proposed Solution

### Description of the Project
**ShareBite** is a premium, lightweight, real-time web application that acts as a hyper-local marketplace matching surplus food donors (restaurants, cafes, supermarkets, households) with recipients (non-profit shelters, soup kitchens, food banks, and individuals in need). 

### How the System Works
1. **Donor Listings:** Registered donors (e.g., a local bakery at closing time) can fill out a quick, mobile-friendly form detailing their surplus items, quantities, dietary labels (Veg/Vegan/Non-Veg), pickup location, and expiry countdown (e.g., "Expires in 3 hours").
2. **Interactive Map & Feed:** Nearby recipient organizations or individuals browse the food listings on a live, interactive city map or sorted list.
3. **Claiming Process:** A recipient clicks "Claim" on an item. The system instantly marks the item as claimed (removing it from the public map to prevent double-booking) and generates a secure **Claim Ticket** with a unique pickup verification code (e.g., `SB-F9B2`).
4. **Collection & Logging:** The recipient presents the code to the donor at the store door, picks up the meals, and the transaction is closed.
5. **Impact Analytics:** The dashboard automatically increments the metrics (Total Meals Saved, Carbon Offset) in real-time, showing the community's collective progress towards a weekly zero-hunger goal.

### How it Helps Solve the Problem
By reducing transaction friction and logistics planning to a simple 30-second action, ShareBite makes food rescue a viable alternative to waste disposal. Commercial donors are incentivized by showing positive CSR metrics (meals shared, carbon offset), while recipients gain a free, predictable source of high-quality food.

### Target Users
- **Donors:** Restaurant managers, bakery owners, supermarket staff, wedding/event caterers, and residential neighbors.
- **Recipients:** Soup kitchens, homeless shelters, community centers, food bank distribution volunteers, and directly affected food-insecure individuals.

---

## 4. Project Features

### A. Dual User Mode Switcher
The application features a toggled header state ("Recipient Mode" vs. "Donor Mode"). When toggled, the application dynamically adjusts its layout: recipient mode allows browsing and claiming, while donor mode unlocks the donation input form and formats the listing controls accordingly.

### B. Live Impact Dashboard & Carbon Tracker
Features real-time metrics showing total meals rescued, equivalent carbon dioxide (CO₂) saved (modeled at 2.5 kg of CO₂ saved per average meal redirected from landfill), and the count of active network partners. An interactive progress bar tracks the city's progress towards a weekly community goal.

### C. Search & Filterable Food Directory
Includes a searchable list layout enabling users to filter food items by category (Cooked Meals, Groceries, Bakery, Fresh Produce) and dietary specifications (Vegetarian, Vegan, Non-Veg). Sorting options allow organizing by soonest expiration, nearest distance, or largest quantity.

### D. Simulated Interactive Map (SVG)
A custom-designed SVG city map that reflects food pins matching the filtered criteria in real-time. Pins feature a radar pulse effect. Clicking a pin launches a customized overlay containing listing details and a one-click claim button.

### E. Donation Intake Form
A clean, validation-supported form for donors to log details. It captures title, category, quantity, expiration hour limits, pickup addresses, and specific instruction notes. Upon submission, it computes map coordinates and publishes the listing on the live board instantly.

### F. Dynamic Claim Tickets
Upon claiming food, recipients receive a visual ticket styled as a printable coupon, featuring a unique verification code, store address, claiming timestamp, and a direct "Cancel Claim" release option to return items to the pool if pickup is no longer possible.

---

## 5. Technology Stack

- **Frontend Interface:** Semantic HTML5 (header, section, main, nav, footer, cards) for excellent accessibility and SEO indexing.
- **Styling Engine:** Vanilla CSS3 featuring custom properties (CSS variables) for modern theme tokens, flexbox/grid alignments, transition easing, and keyframe animations. FontAwesome v6 is integrated for icons.
- **Typography:** Google Fonts integration utilizing 'Outfit' for headers and 'Inter' for body copy.
- **Application Logic:** JavaScript (ES6+) for UI routing, active modal states, dynamic list renders, and coordinate math.
- **State Management & Persistence:** HTML5 Web Storage (`localStorage`) to simulate database transactions client-side, allowing the app to run offline or locally with full persistence.

---

## 6. Project Screenshots (Proof of Work)

*Below are descriptions and screenshots of key user interfaces implemented in the application:*

1. **Impact Dashboard & Hero Interface:** 
   - **Recipient View:** A modern hero header introducing the project's alignment with UN SDG 2, showing the primary KPIs (Total Meals Shared: 14,280+, CO₂ Offset: 35,700kg, 186 Partners) under Shelter / Recipient Mode.
     
     ![Impact Dashboard & Hero Interface (Recipient Mode)](screenshots/screenshot_page_1.png)
     
   - **Donor Mode Switcher:** Shows the layout state when switched to Restaurant / Donor view, highlighting the active transition with a success toast notification.
     
     ![Impact Dashboard & Hero Interface (Donor Mode Toggled)](screenshots/screenshot_page_2.png)

2. **Food Marketplace & Filtering:**
   - Displays the listings layout with category badges (e.g., "bakery", "cooked meals") and countdown timers (e.g., "1h 45m left") in a clean, grid card layout, alongside filters for diet and food type.
     
     ![Food Marketplace & Filtering](screenshots/screenshot_page_3.png)
     
     *Alternative/scrolled views showing category filters and hover interactions:*
     
     ![Food Marketplace & Filtering (Scrolled view)](screenshots/screenshot_page_4.png)
     
     ![Food Marketplace & Filtering (Active hover states)](screenshots/screenshot_page_6.png)

3. **Simulated Live Map Interface:**
   - A custom SVG map reflecting nearby active food pins with pulsating green indicators, alongside listings details in a split-grid container.
     
     ![Simulated Live Map Interface](screenshots/screenshot_page_5.png)

4. **Donation Posting Form:**
   - A glassmorphic form styled in dark mode where restaurants can post details of food surpluses (accessible under the Restaurant / Donor dashboard mode).

5. **Claim Verification Ticket:**
   - The active pickup slip detailing the mock QR code, pickup instructions, and verification code generated dynamically upon claiming an item.
---

## 7. Open Source Repository

- **GitHub Repository Link:** [https://github.com/Shreyansh00001/LENOVOLEAP-TASKS/blob/main/SDG_ShareBite_ShtreyanshSrivastav/](https://github.com/Shreyansh00001/LENOVOLEAP-TASKS/blob/main/SDG_ShareBite_ShtreyanshSrivastav/) 
- **Local Path:** `c:/Users/ytale/Desktop/LENOVO LEAP/webdev/`

---

## 8. Future Scope

1. **Real-time Push Notifications:** Integrating WebSockets to send immediate SMS/Push alerts to local shelter directors the moment a donor posts cooked meals expiring within 2 hours.
2. **Volunteer Delivery Logistics:** Incorporating a third user role ("Couriers") and integrating Mapbox/Google Maps API to calculate optimized routing for local volunteers to pick up and deliver food on bicycles.
3. **Machine Learning Waste Predictor:** Analyzing listing history to advise restaurant owners on food categories they consistently overproduce, helping them cut food procurement costs.
4. **Native Mobile App Development:** Wrapping the client logic with Flutter or React Native to launch on iOS and Android with geo-fencing capabilities.
