# Personal Task Manager

A single-page app built with React, TypeScript and Vite for 5COSC026W.

## Setup

```bash
npm install
npm run dev
```

Then open the address shown in the terminal.

## Live site

https://ashwinjay14.github.io/personal-task-manager/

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
