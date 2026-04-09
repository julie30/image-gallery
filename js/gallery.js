function upDate(previewPic){
	console.log("Image hovered or focused");
	console.log("Image source: " + previewPic.src);
	console.log("Image alt: " + previewPic.alt);

	let imageDiv = document.getElementById("image");
	imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
	imageDiv.innerHTML = previewPic.alt;
}

function unDo(){
	let imageDiv = document.getElementById("image");
	imageDiv.style.backgroundImage = "url('')";
	imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabIndex(){
	let previewImages = document.querySelectorAll(".preview");

	for(let i = 0; i < previewImages.length; i++){
		previewImages[i].setAttribute("tabindex", "0");
		console.log("tabindex added to image " + (i + 1));
	}
}