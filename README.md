# Product display
Download nodejs/npm

Run these commands:
```
npm install --package-lock-only
npm audit
npm ci
npm run images
npm run hexagons
npm start
```
Then CTRL-Click on line to go to local web browser. Or:
or run
```
bash doeverything.sh
```
or
```
npx sunrize BrowseScenes.x3d
```
ISSUES: There are a couple of pecularities:

1. Anchors load in Sunrize, but they on't display.
2. When running in Firefox (see link above), you have to stop the page to get it to work.  Then Anchors work great. If you load images, your load will hang.  Press X.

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
