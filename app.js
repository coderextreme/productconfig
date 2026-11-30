import express from 'express';
import http from 'node:http';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'node:fs';
import { spawn } from 'node:child_process';

let gameServers = {};

var app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get(express.static(__dirname));

function send(res, data, type, next, outfile) {
	sendNoNext(res, data, type, outfile);
	next();
}

function sendNoNext(res, data, type, outfile) {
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

function magic(path, type) {
    // The path argument to magic() is now a regular expression, so string operations are not needed.
    app.get(path, async function(req, res, next) {
	res.setHeader('Content-Type', type);
	var url = req.path;
	try {
		while (url.startsWith("/")) {
			url = url.substr(1);
		}
		console.log(req.ip+":  Requested", url);
		if (fs.existsSync(url)) {
			console.log("Reading", url);
			var data = await fs.promises.readFile(url);
			if (type.startsWith("image") || type.startsWith("audio") || type.startsWith("video")) {
				sendNoNext(res, data, type, url);
			} else {
				sendNoNext(res, data.toString(), type, url);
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

/*
// Pass the command as the first argument, and an array of flags/arguments as the second
const child = spawn('npx', ['sunrize@latest ', 'http://localhost:3000/ContactsApp.x3d']);

// Listen for standard output data chunks
child.stdout.on('data', (data) => {
  console.log(`stdout: ${data}`);
});

// Listen for standard error data chunks
child.stderr.on('data', (data) => {
  console.error(`stderr: ${data}`);
});

// Handle errors (e.g., if the command doesn't exist)
child.on('error', (err) => {
  console.error(`Failed to start subprocess: ${err.message}`);
});

// Detect when the process finishes
child.on('close', (code) => {
  console.log(`Child process exited with code ${code}`);
});
*/
