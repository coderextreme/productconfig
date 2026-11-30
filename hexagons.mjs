"use strict";

import X3D from "x_ite-node";
import { stat, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

let canvas  = X3D.createBrowser();
let Browser = canvas.browser;

function getRandomColor() {
    return new X3D.SFColor(Math.random(), Math.random(), Math.random());
}

async function readNestedFileSystem(dirPath, ext, level) {
  let files = await readdir(dirPath);
  let result = [];

  for(const file of files) {
    let filePath = path.join(dirPath, file);
    let stats = await stat(filePath);

    if (stats.isDirectory()) {
      if (level <= 1) {
	console.log("level", level, filePath);
      	result.push(...await readNestedFileSystem(filePath, ext, level+1));
      }
    } else {
      // console.log("file", file);
      let fileExt = path.extname(file);
      if (fileExt.toLowerCase() === ext) {
      	result.push(filePath);
      }
    }
  };

  return result;
}

async function generateShapes(targetDirectory, targetExtension) {
    let x3dscene   = await Browser.createX3DFromURL(new X3D.MFString(["file:///"+process.env.HOME+"/productconfig/hexagons.x3d"]));
    let shapeContainer = x3dscene.getNamedNode('shapeContainer');
    const files = await readNestedFileSystem(targetDirectory, targetExtension, 0);
    // console.log("Files", files);
    console.log("Files", files.length);

    const onaside = Math.round(Math.sqrt(files.length + 1));
    const scale = onaside * 0.31;
    for (let i = 0; i < files.length; i++) {
	let file = files[i].replaceAll('\\','/');
	let scene_name = file.replace(/^.*\//, "").replace(/[?].*$/, "");
	let url = file.replace(/^.*\//, "").replace(/[?].*$/, "").replace(targetExtension, ".png");
	url = "images/"+url;

	let shape = x3dscene.createNode('Shape');

	let geometry = x3dscene.createNode('IndexedFaceSet');
	geometry.solid = false;
	geometry.coordIndex = new X3D.MFInt32(0, 1, 2, 3, 4, 5, -1);
	geometry.creaseAngle = 3.14;

	let coordinate = x3dscene.createNode('Coordinate');
	coordinate.point = new X3D.MFFloat(-2, 0, -0.01, -1, 1.732, -0.01, 1, 1.732, -0.01, 2, 0, -0.01, 1, -1.732, -0.01, -1, -1.732, -0.01);

	geometry.coord = coordinate;
	let appearance = x3dscene.createNode('Appearance');
	let material = x3dscene.createNode('Material');
	material.diffuseColor = getRandomColor();
	appearance.material = material;
	shape.geometry = geometry;
	shape.appearance = appearance;

	let rectshape = x3dscene.createNode('Shape');
	let rectgeometry = x3dscene.createNode('Rectangle2D');
	rectgeometry.size = new X3D.SFVec2f(2.5, 2.5);
	let rectappearance = x3dscene.createNode('Appearance');
	let rectmaterial = x3dscene.createNode('Material');
	rectmaterial.diffuseColor = getRandomColor();
	rectappearance.material = rectmaterial;
	rectshape.geometry = rectgeometry;
	rectshape.appearance = rectappearance;

	let inline = x3dscene.createNode('Inline');
	inline.global = true;
	inline.load = false;
	inline.url = [file, file.replace(/.*www.web3d.org/,"https://www.web3d.org")];
	inline.bboxSize = new X3D.SFVec3f(2, 2, 2);

	let transform = x3dscene.createNode('Transform');
	transform.translation.x = (i % onaside - onaside * 0.5) * onaside;
	let y_offset =  Math.floor(i / onaside - onaside * 0.5) * onaside;
	if (i % 2) {
		transform.translation.y = y_offset - onaside * 0.5;
	} else {
		transform.translation.y = y_offset;
	}
	transform.translation.z = 0;
	transform.scale.x = scale;
	transform.scale.y = scale;
	transform.scale.z = scale;
	// transform.rotation = new X3D.SFRotation(1, 0, 0, Math.PI / 2);
	/*
	transform.translation.x = Math.random() * 20 - 10;
	transform.translation.y = Math.random() * 20 - 10;
	transform.translation.z = Math.random() * 20 - 10;
	*/
	let anchor = x3dscene.createNode('Anchor');
	anchor.url = [file, file.replace(/.*www.web3d.org/,"https://www.web3d.org")];
	anchor.load = true;
	anchor.parameter = ["target=_self"];
	anchor.children.push(shape);

	let imageTexture = x3dscene.createNode('ImageTexture');
	// console.log(url);
	imageTexture.url = [url];
	imageTexture.load = true;
	rectappearance.texture = imageTexture;
	anchor.children.push(rectshape);
	anchor.children.push(inline);

	let booleanTrigger = x3dscene.createNode('BooleanTrigger');

	let touchSensor = x3dscene.createNode('TouchSensor');
	touchSensor.description = scene_name;
	transform.children.push(touchSensor);
	transform.children.push(booleanTrigger);
	transform.children.push(anchor);

	await Browser.addRoute(touchSensor, "isOver", imageTexture, "set_load");
	await Browser.addRoute(touchSensor, "isActive", anchor, "set_load");
	await Browser.addRoute(touchSensor, "isActive", inline, "set_load");
	    /*
	await Browser.addRoute(touchSensor, "touchTime", booleanTrigger, "set_triggerTime");
	await Browser.addRoute(booleanTrigger, "triggerTrue", imageTexture, "set_load");
	await Browser.addRoute(booleanTrigger, "triggerTrue", anchor, "set_load");
	await Browser.addRoute(booleanTrigger, "triggerTrue", inline, "set_load");
	*/


	shapeContainer.children.push(transform);


	if (i % 50 == 0) {
    		console.log("Batch", i);
	}
    }
    let xml = x3dscene.toXMLString();
    await writeFile("BrowseScenes.x3d", xml);
}

async function initialize() {

    let targetDirectory = process.env.HOME+'/www.web3d.org/x3d/content/examples/HumanoidAnimation/WinterAndSpring';
    let targetExtension = '.x3d';
    generateShapes(targetDirectory, targetExtension);
}

initialize();
