# Lab Project Showcase App

## Description

This project is a React single page application for displaying personal projects. Users can view existing projects, add new projects, and search for projects by title.

The application was created as part of a React assignment focusing on components, state management, props, event handling, and responsive design.

## Features

- Display a list of projects
- Add new projects using a form
- Search for projects by title
- Responsive layout for different screen sizes
- Reusable React components
- Basic tests using Jest and React Testing Library

## Technologies Used

- React
- JavaScript
- Vite
- CSS
- Jest
- React Testing Library

## Project Structure

```text
src/
├── components/
│   ├── AddProject.jsx
│   ├── Header.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectList.jsx
│   └── SearchBar.jsx
├── App.jsx
├── App.css
├── App.test.jsx
├── index.css
├── main.jsx
├── setupTests.js
└── styleMock.js
```

## Getting Started

### Install Dependancies

After cloning the repository, install the required packages:

``` Bash
npm install
```

### Run the Application

Start the development server with:

``` Bash
npm run dev
```
The application will then be available at the local development URL shown in the terminal.

### Run the Tests

To run the Jest tests:

``` Bash
npm run test
```

The tests check the main functionality of the application, including displaying projects, adding projects, and searching for projects.

### Create a Production Build

To create a production build:

``` Bash
npm run build
```

## How It Works

The main project list is managed using React's ```useState``` hook.

The ```AddProject``` component receives a function from ```App``` through props. When the form is submitted, the new project is sent back to ```App``` and added to the project list.

The search feature uses the search term entered by the user to filter the projects by their title.

The application is divided into smaller components to make the code easier to understand and maintain.

## Components
### Header

Displays the main application heading:

#### Personal Project Showcase App

### AddProject

Contains the form used to add a new project. It includes fields for the project title and description.

### SearchBar

Contains the search input used to filter the displayed projects.

### ProjectList

Receives the projects through props and displays the list of projects.

### ProjectCard

Displays the information for an individual project.

### Testing

The application uses Jest and React Testing Library.

The current tests check that:

- Existing projects are displayed.
- A user can add a new project.
- A user can search for a project.

Tests can be run using:

```bash
npm run test
```

## AI Assistance

AI was used to assist with parts of the development process.

In particular, AI assistance was used when setting up the Jest and React Testing Library testing environment and when working on some of the CSS styling.

The application functionality and React concepts were worked through and tested during the development of the project.

### Author

Ralph Njuguna