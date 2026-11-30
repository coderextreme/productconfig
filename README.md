# Product display
Download nodejs/npm

Run these commands:
```
npm install --package-lock-only
npm audit
npm ci
npm run images
npm run hexagons
bash app.sh
```
Then CTRL-Click on the link to go to local web browser. Or:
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
2. A back button is desired in the web browser.
3. Sunrize doesn't load new scenegrpah when clicked.  Perhaps open a new tab.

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
