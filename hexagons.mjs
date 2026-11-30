"use strict";

let fs = null;
let path = null;

function getRandomColor() {
    return new SFColor(Math.random(), Math.random(), Math.random());
}

function readNestedFileSystem(dirPath, ext) {
  let files = fs.readdirSync(dirPath);
  let result = [];

  files.forEach(file => {
    let filePath = path.join(dirPath, file);
    let stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      result.push(...readNestedFileSystem(filePath, ext));
    } else {
      let fileExt = path.extname(file);
      if (fileExt.toLowerCase() === ext) {
      	result.push(filePath);
      }
    }
  });

  return result;
}

function generateShapes(targetDirectory, targetExtension) {
    let shapeContainer = Browser.currentScene.getNamedNode('shapeContainer');
    const files = readNestedFileSystem(targetDirectory, targetExtension);

    const onaside = Math.round(Math.sqrt(files.length + 1));
    const scale = onaside * 0.31;
    for (let i = 0; i < files.length; i++) {
    // for (let i = 0; i < 10; i++) {
	let file = files[i].replaceAll('\\','/');
	let scene_name = file.replace(/^.*\//, "").replace(/[?].*$/, "");
	let url = file.replace(/^.*\//, "").replace(/[?].*$/, "").replace(targetExtension, ".png");
	url = "images/"+url;

	let shape = Browser.currentScene.createNode('Shape');

	let geometry = Browser.currentScene.createNode('IndexedFaceSet');
	geometry.solid = false;
	geometry.coordIndex = new MFInt32(0, 1, 2, 3, 4, 5, -1);
	geometry.creaseAngle = 3.14;

	let coordinate = Browser.currentScene.createNode('Coordinate');
	coordinate.point = new MFFloat(-2, 0, -0.01, -1, 1.732, -0.01, 1, 1.732, -0.01, 2, 0, -0.01, 1, -1.732, -0.01, -1, -1.732, -0.01);

	geometry.coord = coordinate;
	let appearance = Browser.currentScene.createNode('Appearance');
	let material = Browser.currentScene.createNode('Material');
	material.diffuseColor = getRandomColor();
	appearance.material = material;
	shape.geometry = geometry;
	shape.appearance = appearance;

	let rectshape = Browser.currentScene.createNode('Shape');
	let rectgeometry = Browser.currentScene.createNode('Rectangle2D');
	rectgeometry.size = new SFVec2f(2.5, 2.5);
	let rectappearance = Browser.currentScene.createNode('Appearance');
	let rectmaterial = Browser.currentScene.createNode('Material');
	rectmaterial.diffuseColor = getRandomColor();
	rectappearance.material = rectmaterial;
	rectshape.geometry = rectgeometry;
	rectshape.appearance = rectappearance;

	/*
	let inline = Browser.currentScene.createNode('Inline');
	inline.global = true;
	inline.url = [file];
	inline.bboxSize = new SFVec3f(2, 2, 2);
	*/

	let transform = Browser.currentScene.createNode('Transform');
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
	// transform.rotation = new SFRotation(1, 0, 0, Math.PI / 2);
	/*
	transform.translation.x = Math.random() * 20 - 10;
	transform.translation.y = Math.random() * 20 - 10;
	transform.translation.z = Math.random() * 20 - 10;
	*/
	let anchor = Browser.currentScene.createNode('Anchor');
	console.log(file);
	anchor.url = [file];
	anchor.parameter = ["target=_self"];
	anchor.children.push(shape);

	let imageTexture = Browser.currentScene.createNode('ImageTexture');
	console.log(url);
	imageTexture.url = [url];
	rectappearance.texture = imageTexture;
	anchor.children.push(rectshape);

	// anchor.children.push(inline);

	let touchSensor = Browser.currentScene.createNode('TouchSensor');
	touchSensor.description = scene_name;
	transform.children.push(touchSensor);
	transform.children.push(anchor);

	shapeContainer.children.push(transform);

	// remove Script node
	const scene = Browser.currentScene;
	const nodeToRemove = scene.getNamedNode("ScriptDEF");
	const index = scene.rootNodes.indexOf(nodeToRemove);
	if (index !== -1) {
    		scene.rootNodes.splice(index, 1);
	}

	let xml = Browser.currentScene.toXMLString();
	console.log(xml);
	fs.writeFileSync("ContactsApp.x3d", xml);
    }
}

async function initialize() {
    fs = await import('fs');
    path = await import('path');
    let targetDirectory = '/home/yottzumm/www.web3d.org/x3d/content/examples/HumanoidAnimation/WinterAndSpring/';
    let targetExtension = '.x3d';
    generateShapes(targetDirectory, targetExtension);
}
