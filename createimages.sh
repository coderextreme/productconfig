#!/bin/bash
items=()
for item in /home/yottzumm/www.web3d.org/x3d/content/examples/HumanoidAnimation/*/*.x3d
do
	echo $item ...
	items+=("-s")
	items+=("100x100")
	items+=("-i")
	items+=("$item")
	items+=("-o")
	filename=`basename $item .x3d`.png
	items+=("images/$filename")
done
node_modules/.bin/x3d-image "${items[@]}"
