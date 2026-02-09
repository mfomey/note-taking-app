Note Taking App (Note-mon)

Prerequisites
Before you start, make sure you have node.js, npm, nodemon, express, express-session, mongoose, passport, and passport-local installed on your machine.

High Level Architecture
This project uses the MERN tech stack (minus React).

File Structure
note-taking-app
    models
        models.js
    node_modules
    public/ # frontend code
        css
            styles.css
        index.html
        js
            login.js
            note.js
        login.html
        note-mon-logo.jpeg
        parchment.jpg
    routers
        authRouter.js
        noteRouter.js
    server.js/ # backend code
    package-lock.json
    package.json
    README.md

Frontend Setup
1. Open the public folder and view the login.html and index.html file in a web browser.
2. The login.html is the landing page you will see once you run the project.
3. The index.html is what you will see once you have registered as a user, logged in, and are ready to create a note.

Backend Setup
1. From within a terminal, cd into the root of the repo and run npm install. This will install all the dependencies you need for this project.
2. Next, run npm start. You should see a message: Server is running on http://localhost:3000

Back in your browser, type or paste http://localhost:3000. This will take you to the landing page and allow you to try the app!

Enjoy!