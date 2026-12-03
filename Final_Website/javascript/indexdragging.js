"use strict"




/* The code for the draggable boxes on the index page */
var dbd = document.getElementById("cu");
var rain = document.getElementById("rain");
var control = document.getElementById("control");
var about = document.getElementById("about");




const dropLocation = document.getElementById("drop-target");

dbd.addEventListener("dragstart", (ev) => {
ev.dataTransfer.setData("text/plain", cu.id);
});


rain.addEventListener("dragstart", (ev) => {
ev.dataTransfer.setData("text/plain", rain.id);
});

control.addEventListener("dragstart", (ev) => {
ev.dataTransfer.setData("text/plain", control.id);
});

about.addEventListener("dragstart", (ev) => {
ev.dataTransfer.setData("text/plain", about.id);
});

about.addEventListener("click", (ev) => {
  if(window.matchMedia("(max-width: 480px)").matches){
    window.location.href =  "about.html"; 
  }
});

control.addEventListener("click", (ev) => {
  if(window.matchMedia("(max-width: 480px)").matches){
    window.location.href =  "control.html"; 
  }
});

rain.addEventListener("click", (ev) => {
  if(window.matchMedia("(max-width: 480px)").matches){
    window.location.href =  "rain.html"; 
  }
});

dbd.addEventListener("click", (ev) => {
  if(window.matchMedia("(max-width: 480px)").matches){
    window.location.href =  "cu.html"; 
  }
});


// Cancel dragover so that drop can fire
dropLocation.addEventListener("dragover", (ev) => {
  ev.preventDefault();
});

dropLocation.addEventListener("drop", (ev) => {
  ev.preventDefault();
  window.location.href =  ev.dataTransfer.getData("text/plain")+".html"; 
});
