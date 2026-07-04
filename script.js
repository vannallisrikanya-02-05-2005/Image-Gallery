// Store all images
let images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

// Open Lightbox
function openImage(img){

    document.getElementById("lightbox").style.display = "block";
    document.getElementById("largeImage").src = img.src;

    images.forEach(function(image,index){
        if(image.src == img.src){
            currentIndex = index;
        }
    });

}

// Close Lightbox
function closeImage(){
    document.getElementById("lightbox").style.display = "none";
}

// Next Image
function nextImage(){

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("largeImage").src = images[currentIndex].src;

}

// Previous Image
function previousImage(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    document.getElementById("largeImage").src = images[currentIndex].src;

}

// Filter Images
function filterSelection(category){

    let items = document.getElementsByClassName("image");

    for(let i=0;i<items.length;i++){

        if(category=="all"){
            items[i].style.display="block";
        }

        else if(items[i].classList.contains(category)){
            items[i].style.display="block";
        }

        else{
            items[i].style.display="none";
        }

    }

}