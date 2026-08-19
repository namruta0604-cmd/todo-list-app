# TaskFlow — To-Do List Web App

TaskFlow is a professional, responsive To-Do List Web App created with HTML5, CSS3 and vanilla JavaScript. It is suitable for a Full Stack Development Internship task and requires no frontend framework or external library.

## Features

- Add tasks
- Edit tasks
- Mark tasks completed/uncompleted
- Delete tasks with confirmation
- Prevent empty tasks
- All / Pending / Completed filters
- Pending task counter
- Clear Completed button
- Current day, date, month and year displayed automatically
- Persistent tasks using browser localStorage
- Responsive desktop, tablet and mobile UI
- Accessible labels, focus states and semantic HTML
- Safe task rendering with `textContent`

## Project Structure

```text
todo-list-web-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

No installation is required.

1. Extract the project folder.
2. Open the folder in VS Code or another editor.
3. Open `index.html` in a modern browser.
4. Alternatively, use VS Code Live Server for local development.

## How localStorage Works

The application uses the localStorage key:

`taskflow_tasks`

When tasks change, JavaScript uses:

`JSON.stringify(tasks)`

to convert the task array into a string and stores it in the browser.

When the application starts, it uses:

`JSON.parse(savedTasks)`

to convert the stored string back into a JavaScript array.

Because localStorage is browser-based, refreshing or reopening the application in the same browser keeps the saved tasks.

## Date Feature

The current date is generated with JavaScript's `Date` object. The application formats it using `toLocaleDateString()` and displays the weekday, day, month and year.

The date is never hard-coded and changes automatically when the application is opened on another day.

Example:

`Wednesday, 19 August 2026`

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage

## Testing Checklist

- Add a task.
- Try adding an empty task and confirm validation appears.
- Edit a task.
- Complete and uncomplete a task.
- Delete a task and test the confirmation.
- Switch between All, Pending and Completed.
- Clear completed tasks.
- Refresh the browser and confirm tasks remain.
- Check the current date, month and year.
- Resize the browser or test on mobile to confirm responsive layout.
