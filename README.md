# Personal Task Manager

A single-page app built with React, TypeScript and Vite for 5COSC026W.

## Live site

https://ashwinjay14.github.io/personal-task-manager/

Log in with the demo account: `demo@example.com` and `Password123`.

## Features

- View tasks from a JSON file, with loading, error and empty messages
- Search, filter and sort tasks
- Open a task on its own page
- Add, edit and delete tasks, with a confirmation before deleting
- Forms with an error message under each field
- Simulated login and logout, with task pages protected
- Layouts for phones and laptops
- Full keyboard support

## Screenshots

**Task list on a laptop**

![Task list at 1280 px wide](docs/screenshots/task-list-1280.png)

**Task list on a phone**

<img src="docs/screenshots/task-list-375.png" alt="Task list at 375 px wide" width="300">

**Login**

![Login page with the demo account details](docs/screenshots/login.png)

**Task details**

![Details of one task with edit and delete buttons](docs/screenshots/task-detail.png)

**Form validation**

![Add task form showing errors for the title and due date](docs/screenshots/create-form-errors.png)

**Delete confirmation**

![Dialog asking the user to confirm deleting a task](docs/screenshots/delete-dialog.png)

## Setup

You need [Node.js](https://nodejs.org/) 24 or later.

```bash
git clone https://github.com/AshwinJay14/personal-task-manager.git
cd personal-task-manager
npm install
```

## Running the app

```bash
npm run dev
```

Then open the address shown in the terminal.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the app for development |
| `npm test` | Runs the tests once |
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Opens the built site locally |

## Project structure

| Folder | Contents |
|---|---|
| `src/components` | Reusable parts of the interface |
| `src/pages` | One component for each page |
| `src/services` | Loading and saving tasks, and logging in |
| `src/stores` | Zustand stores for the login session and filters |
| `src/hooks` | `useTasks`, which loads tasks and tracks loading and errors |
| `src/utils` | Filtering, validation and formatting |
| `src/types` | Shared TypeScript types |
| `src/test` | Test setup and sample data |

## State management

- **Local state (`useState`)** is used for things only one component needs, such as form values and whether the delete dialog is open.
- **Zustand** is used for state that several pages share: the login session and the list filters.
- **Tasks** are kept in the service layer, which acts like a small server. Pages load them through `useTasks`, so there is only one copy of the data.

There is no real server, so changes to tasks are lost when the page is refreshed.

## Login and token security

The login is a simulation. The demo account is part of the code that is sent to the browser, so it does not protect anything, and the protected routes only hide pages. A real app would check the password and the token on a server.

The simulated token is kept in `sessionStorage`. This keeps the user logged in after a refresh, and the browser clears it when the tab is closed, unlike `localStorage`. The risk is cross-site scripting (XSS): any harmful script running on the page could read the token. React escapes text by default, which lowers this risk but does not remove it. A real app would use an `HttpOnly` cookie, which scripts cannot read.

## Testing

The tests use [Vitest](https://vitest.dev/) and React Testing Library. Run them with `npm test`. They also run on GitHub before each deployment.

- **Service tests** cover loading, adding, updating and deleting tasks, logging in, and the errors for each.
- **Component tests** cover form validation, search, a failed delete, a failed load, and logging in and out.

The settings are in the `test` section of `vite.config.ts`. It uses `jsdom`, a simulated browser, and runs `src/test/setup.ts` before each test file.

## Deployment

A GitHub Actions workflow deploys each push to `main` to GitHub Pages. The app uses `HashRouter`, because GitHub Pages would show its own 404 page if a route such as `/tasks` was refreshed. With a hash, the server always sends `index.html` and React Router picks the page.

## JSON data structure

The starting tasks are stored in `public/data/tasks.json` as an array of 12 records. Each task looks like this:

```json
{
  "id": "task-1",
  "title": "Finish React coursework",
  "description": "Build, test and deploy the task manager app.",
  "category": "University",
  "priority": "high",
  "status": "in-progress",
  "dueDate": "2027-01-07"
}
```

| Field | Meaning |
|---|---|
| `id` | Unique identifier |
| `title` | Short name of the task |
| `description` | More detail about the task |
| `category` | Area of life, such as University or Home |
| `priority` | `low`, `medium` or `high` |
| `status` | `todo`, `in-progress` or `done` |
| `dueDate` | Due date in `YYYY-MM-DD` format |

The matching TypeScript type is in `src/types/task.ts`.

## AI tools declaration

I used Claude (Claude Code) as a learning and coding assistant on this project. I used it to help plan the work, set up the project and deployment, and draft code. I have reviewed and tested the code and can explain how it works.

Roughly **[to be confirmed]%** of the submitted code was AI-assisted.
