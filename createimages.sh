for i in /home/yottzumm/www.web3d.org/x3d/content/examples/HumanoidAnimation/WinterAndSpring/*.x3d
do
	echo $i ...
	node_modules/.bin/x3d-image -a -i $i -o images/`basename "$i" .x3d`.png
done
