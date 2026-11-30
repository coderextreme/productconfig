#!/bin/bash
# ln -s /home .
npm install --package-lock-only
npm audit
npm ci
npm run hexagons
npm start
