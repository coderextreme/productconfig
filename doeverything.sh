#!/bin/bash
# Do the symbolic link only in testing, as it may open your home folder up for attack from the app.js web server (npm start)
# ln -s /home .
npm install --package-lock-only
npm audit
npm ci
npm run hexagons
npm start
echo Ctrl-Click the link
