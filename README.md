# Product display
Download nodejs/npm

Run these commands:
```
npm install --package-lock-only
npm audit
npm ci
npm run hexagons
npm start
```
Then CTRL-Click on line to go to local web browser.

There are a couple of pecularities:

1. Anchors load in Sunrize, but Don't display.
2. When running in Firefox (see link above), you have to stop the page to get it to work.  Then Anchors work great.
or run
```
bash doeverything.sh
```
If you want to regenerate images, run:
```
npm run images
```
Enjoy!

also facs.x3d and the python programs.

# JSON Product database population
```
python connect.py
```

Sample query GUI
```
py query.py
```
