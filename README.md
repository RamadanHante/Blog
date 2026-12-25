# Fieldnotes Blog — React Homework

A beginner-friendly multi-page React blog app.

## Requirements included

- React Router pages:
  - `/` — post list
  - `/posts/:id` — post detail
  - `/new` — create a post
  - `/about` — about page
  - `*` — friendly 404 page
- Shared navigation with active link styling.
- `useParams` for the post detail route.
- `useEffect` and `fetch()` to load posts from JSONPlaceholder.
- Loading, error, and empty states.
- Controlled form with one change handler.
- Per-field validation for title, author, and body.
- Successful submission adds a post and navigates home.
- Responsive layout for smaller screens.

## Run the project

1. Install Node.js if it is not already installed.
2. Open this project folder in VS Code.
3. Open the terminal in the project folder.
4. Run:

   ```bash
   npm install
   ```

5. Then run:

   ```bash
   npm run dev
   ```

6. Open the local address shown by Vite
   (usually `http://localhost:5173`).

## API note

The app loads sample posts from:

`https://jsonplaceholder.typicode.com/posts`

An internet connection is needed to load the initial sample posts.

Posts created using the form are added to React state.
They remain visible while the app is running, but are not
saved to the online API or permanently stored after refresh.

## Main folders

```text
src/
├── components/
│   ├── LoadingMessage.jsx
│   └── PostCard.jsx
├── pages/
│   ├── About.jsx
│   ├── BlogHome.jsx
│   ├── NewPost.jsx
│   ├── NotFound.jsx
│   └── PostDetail.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```
