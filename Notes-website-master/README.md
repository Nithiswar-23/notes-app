# 📝 Notekeeper — Notes Management App

A feature-rich notes management application built with **React JS**, **Tailwind CSS**, **React Router DOM**, and **localStorage** persistence.

---

## ✨ Features

### Notes Management
- **Create** notes with title, description, and tags
- **Edit** existing notes inline via modal
- **View** expanded note details in a clean modal
- **Delete** notes by moving them to Trash

### Search & Filter
- 🔍 **Search** notes by title or content (live filtering)
- 🏷️ **Filter by tag** — click any tag in the sidebar to filter

### Organization
- 📌 **Pin** important notes — they float to the top
- 📦 **Archive** notes to declutter your main view
- 🗑️ **Trash** — soft-delete with restore or permanent delete
- **Empty Trash** to permanently remove all trashed notes

### Data Persistence
- All notes are saved to **localStorage** automatically
- Notes survive page refreshes and browser restarts

---

## 🛠 Tech Stack

| Technology | Usage |
|---|---|
| React JS 18 | UI components, state, hooks |
| Tailwind CSS 3 | All styling via utility classes |
| React Router DOM v6 | Multi-page routing (`/`, `/archive`, `/trash`) |
| localStorage | Client-side data persistence |

---

## 📁 Project Structure

```
notes-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx        # Navigation with React Router NavLink
│   │   ├── Topbar.jsx         # Search bar + action buttons
│   │   ├── NoteCard.jsx       # Card layout with hover actions
│   │   ├── NoteModal.jsx      # Create / Edit note modal
│   │   ├── ViewModal.jsx      # Expanded note detail modal
│   │   ├── TagPill.jsx        # Reusable colored tag chip
│   │   ├── TagsInput.jsx      # Tag entry with keyboard support
│   │   └── EmptyState.jsx     # Empty screen placeholder
│   ├── context/
│   │   └── NotesContext.jsx   # Global state + localStorage sync
│   ├── hooks/
│   │   └── useSearch.js       # Custom search/filter hook
│   ├── pages/
│   │   ├── NotesPage.jsx      # / — main notes feed
│   │   ├── ArchivePage.jsx    # /archive
│   │   └── TrashPage.jsx      # /trash
│   ├── utils/
│   │   └── helpers.js         # formatDate, tagColorClass
│   ├── App.jsx                # BrowserRouter + layout shell
│   └── index.js               # React entry point
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ and npm

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## 🎨 Design

- **Font**: Playfair Display (headings) + DM Sans (body)
- **Color palette**: Warm parchment tones — cream, tan, gold, espresso
- **Theme**: Editorial / luxury notebook aesthetic
- **Animations**: Smooth card-in, fade-in, slide-up transitions

---

## 📌 Usage Guide

| Action | How To |
|---|---|
| Create a note | Click **✦ New Note** in the top bar |
| Edit a note | Hover a card → click ✏️, or open it and click Edit |
| Pin a note | Hover a card → click 📌 |
| Archive a note | Hover a card → click 📦 |
| Trash a note | Hover a card → click 🗑️ |
| Filter by tag | Click a tag in the left sidebar |
| Search | Type in the search bar at the top |
| Restore trashed note | Go to Trash → click ↩️ on the card |
| Delete permanently | Go to Trash → click 💀, or use Empty Trash |
