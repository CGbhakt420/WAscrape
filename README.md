# WhatsApp Phone Number Scraper — Usage Guide

This project extracts phone numbers from WhatsApp group participants, processes them, and stores them in a database.

## Setup

```bash
npm install
```

If using any already provided database:

* Place `yourDatabase.db` inside the `/prisma` folder.
* Run:

```bash
npx prisma generate
```

---

# How to Use

## 1. Extract Numbers from WhatsApp (`paste.js`)

### What `paste.js` does

* Scrapes phone numbers from a WhatsApp group’s participant list.
* Automatically scrolls through the list.
* Collects all visible phone numbers.
* Downloads a `.txt` file with numbers.

### How to use `paste.js`

1. Open **WhatsApp Web** in your browser.

2. Open the group you want.

3. Click:

   ```
   Group Info → Participants List
   ```

   (make sure the participant list popup is visible)

4. Open browser Developer Tools:

   * Press `F12` or `Ctrl + Shift + I`
   * Go to **Console**

5. Paste the entire `paste.js` code and press **Enter**.

6. A file will download:

   ```
   whatsapp_numbers_<timestamp>.txt
   ```

This file contains all collected phone numbers.

---

## 2. Import Numbers into Database (`importNumbers.js`)

### What it does

* Reads phone numbers from multiple text files.
* Saves them into the database (`contacts.db`).
* Avoids duplicates (phone numbers are unique).

### How to use

Put your numbers file in the project folder, then run:

```bash
node importNumbers.js
```

This stores numbers in the `Contact` table.

---

## 3. Merge Multiple Files (`merge.js`)

### What it does

* Combines multiple number files.
* Removes duplicate phone numbers.
* Outputs one clean list.

Useful when scraping multiple groups.

### How to use

```bash
node merge.js
```

This creates a merged output file with unique numbers.

---

# Database

This project uses SQLite.


### Contact model:

* `id` → auto increment ID
* `phone` → unique phone number
* `createdAt` → timestamp

---

# Typical Workflow

1. Scrape numbers from WhatsApp using `paste.js`
2. Merge files if needed using `merge.js`
3. Import numbers into database using `importNumbers.js`

```
WhatsApp → paste.js → txt files → merge.js → importNumbers.js → database
```

---

# ⚠️ Notes

* Open the WhatsApp participants list before running `paste.js`.
* The scraper scrolls automatically — let it finish.
* Database file (`contacts.db`) is not included in the repository.
* Share database separately if needed.

---
