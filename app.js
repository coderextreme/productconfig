import express from 'express';
import http from 'node:http';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'node:fs';
import { access, constants } from 'node:fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let app = express();
app.get(express.static(__dirname));

function send(res, data, type, outfile) {
	// console.error("Type", type);
	try {
		if (!type.startsWith("image/")) {
			res.header("Content-Type", type);
		}
		res.header("Content-Type-Options", "nosniff");
	} catch (e) {
		console.error(e);
	}
	console.log("    Replied with File", outfile);
	res.send(data);
}

async function checkExists(path) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}


async function magic(path, type) {
    // The path argument to magic() is now a regular expression, so string operations are not needed.
    app.get(path, async function(req, res, next) {
	res.setHeader('Content-Type', type);
	var url = req.path;
	try {
		while (url.startsWith("/")) {
			url = url.substr(1);
		}
		
		if (await checkExists(url)) {
			console.log("Reading", url);
			var data = await fs.promises.readFile(url);
			if (type.startsWith("image") || type.startsWith("audio") || type.startsWith("video")) {
				send(res, data, type, url);
			} else {
				send(res, data.toString(), type, url);
			}
		} else {
			console.error("File does not exist", url);
		}
	} catch (e) {
		console.error(e, "Couldn't read", url);
		next();
	}
    });
}

magic(/.*\.js$/i, "text/javascript");
magic(/.*\.css$/i, "text/css");
magic(/.*\.mjs$/i, "text/javascript");
magic(/.*\.png$/i, "image/png");
magic(/.*\.xhtml$/i, "application/xhtml+xml");
magic(/.*\.wasm$/i, "application/wasm");
magic(/.*\.svg$/i, "image/svg+xml");
magic(/.*\.woff2$/i, "font/woff2");
magic(/.*\.html$/i, "text/html");
magic(/.*\.x3d$/i, "model/x3d+xml");

http.createServer(app).listen(3000, () => {
  console.log('HTTP server running at http://localhost:3000/index.html');
});
