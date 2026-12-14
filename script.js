
var burgzImages = {
  bun1: "images/buns.png",
  catsup: "images/toemater.png",
  lettuce: "images/letters.png",
  tomato: "images/toemater.png",
  meat: "images/meat.png",
  cheese: "images/cheese.png",
  bun2: "images/topbuns.png",
};
var dialouges = [
  "It looks like these ingredients are prepared quite well. . .",
  "But even donkeys can follow orders sometimes.",
  "Now, I have high expectations for this DELUXE JORDAN BURGER.",
  "Even if said burger comes from a bloody idiot.",
  "It shall be tailored to my highly specific order, and I will expect nothing less.",
  ". . .",
  "WHAT ARE YOU WAITING FOR, A MEDAL?!",
  "GET TO MAKING MY FORKING BURGER!",
  "</i>(Idiot sandwich...)</i>",
  "<i>Gordon walks away.</i>",
  "</i>God, I hate that guy.</i>",
  "</i>Didn't even tell me how he likes his burger...</i>",
  "</i>Maybe something in here could help me?</i>"
];
var IdMatch = {
  m12: "<i>A brown oven mitt.</i>",
  sp2: "<i>A red sauce packet.</i>",
  fr2: "<i>A red fork.</i>",
  yk2: "<i>A yellow knife.</i>",
  mt2: "<i>A diagram of prime cow cuts.</i>",
  ge2: "<i>A green egg timer.</i>",
  m22: "<i>A brown oven mitt.</i>",
};

var otherdialouge = [
  "Wrong...",
  "Hmmm...",
  "Maybe I've been going at this in the wrong direction...",
];
var i = 0;
var j = 65;
var k = 0;
let musicPlay = false;
var burglist = [];
var correctlist = [
  "bun1",
  "lettuce",
  "tomato",
  "cheese",
  "meat",
  "catsup",
  "bun2",
];
var oldcorrectlist = [
  "bun1",
  "catsup",
  "meat",
  "cheese",
  "tomato",
  "lettuce",
  "bun2",
];
document.getElementById("no").addEventListener("ended", () => {
  document.getElementById("BGM").volume = 0.5;
  });
function textOver(z){
    if (z.id == "m1") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "18%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
if (z.id == "sp") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "29%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
  if (z.id == "mt") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "40%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
if (z.id == "mt") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "51%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
  if (z.id == "yk") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "62%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
    if (z.id == "rf") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "73%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
  if (z.id == "ge") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "84%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
    if (z.id == "m2") {
document.getElementById(z.id + "2").style.display = "block";
document.getElementById(z.id + "2").style.left = "95%";
document.getElementById(z.id + "2").innerHTML = IdMatch[z.id + "2"];
}
}
function textGone(z){
document.getElementById(z.id + "2").style.display = "none";
}
function must(){
  document.getElementById("BGM").volume = 0.05;
  document.getElementById("no").play();
}
function mouse1(event) {
  let mouseX = event.clientX;
  let mouseY = event.clientY;
  if (document.getElementById("b1").style.display == "flex") {
    document.getElementById("texts").style.display = "flex";
    document.getElementById("texts").style.left = mouseX - 56 + "px";
    document.getElementById("texts").style.top = mouseY - 20 + "px";
  }
}
function hmouse1() {
  document.getElementById("texts").style.display = "none";
  document.getElementById("texts2").style.display = "none";
  document.getElementById("texts3").style.display = "none";
}

function mouse2(event2) {
  let mouseX = event2.clientX;
  let mouseY = event2.clientY;
  if (document.getElementById("b2").style.display == "flex") {
    document.getElementById("texts2").style.display = "flex";
    document.getElementById("texts2").style.top = mouseY - 20 + "px";
    document.getElementById("texts2").style.left = mouseX - 75 + "px";
  }
}

function mouse3(event3) {
  let mouseX = event3.clientX;
  let mouseY = event3.clientY;
  if (document.getElementById("b3").style.display == "flex") {
    document.getElementById("texts3").style.display = "flex";
    document.getElementById("texts3").style.top = mouseY - 20 + "px";
    document.getElementById("texts3").style.left = mouseX - 75 + "px";
  }
}

function click() {
  document.getElementById("clicc").play();
    if(musicPlay == false){
    document.getElementById("BGM").volume = 0.5;
    document.getElementById("BGM").play();
    musicPlay = true;
}
}

document.getElementById("b1").addEventListener("mousemove", mouse1);
document.getElementById("b1").addEventListener("mouseleave", hmouse1);

document.getElementById("b2").addEventListener("mousemove", mouse2);
document.getElementById("b2").addEventListener("mouseleave", hmouse1);

document.getElementById("b3").addEventListener("mousemove", mouse3);
document.getElementById("b3").addEventListener("mouseleave", hmouse1);

document.getElementById("bacc").addEventListener("click", click);
document.getElementById("unbacc").addEventListener("click", click);
document.getElementById("b2").addEventListener("click", click);
function offdialouge() {
  document.getElementById("b1").style.display = "flex";
  document.getElementById("b2").style.display = "flex";
  document.getElementById("b3").style.display = "flex";
  document.getElementById("b3").style.marginLeft = 3 + "%";
  document.getElementById("b1").style.opacity = 0.3;
  document.getElementById("b2").style.opacity = 0.3;
  document.getElementById("b3").style.opacity = 0.3;
  document.getElementById("chat").style.display = "none";
}
function dialougeup() {
  if (k > 7) {
    document.getElementById("unbacc").removeAttribute("onclick", "dialougeup()");
    document.getElementById("bacc").removeAttribute("onclick", "dialougedown()");
    offdialouge();
  }
  console.log(k);
  k++;
  document.getElementById("changing").innerHTML = dialouges[k];
  console.log(k);
}
function dialougedown() {
  k--;
  console.log(k);
  document.getElementById("changing").innerHTML = dialouges[k];
  if (k < 0) {
    k = 0;
    document.getElementById("changing").innerHTML = dialouges[k];
    console.log(k);
  }
}

function openModalReal(element) {
  if (element.id == "b1") {
    document.getElementById("open").play();
    document.getElementById("myModal").classList.add("center-content");
    document.getElementById("myModal").style.display = "flex";
  } else if (element.id == "b2") {
    document.getElementById("myModal2").classList.add("center-content");
    document.getElementById("myModal2").style.display = "flex";
  } else {
    document.getElementById("open").play();
    document.getElementById("myModal3").classList.add("center-content");
    document.getElementById("myModal3").style.display = "flex";
  }
}

function closeModalReal() {
    document.getElementById("close").play();
  document.getElementById("myModal").style.display = "none";
  document.getElementById("myModal2").style.display = "none";
    document.getElementById("myModal3").style.display = "none";
}

function putOn(x) {
    document.getElementById("clicc").play();
  document.getElementById(x.id).classList.remove("clickable2");
  document.getElementById(x.id).classList.add("clicked");
  burglist.push(x.id);
  document.getElementById(burglist[i]).onclick = null;
  console.log(burglist);
  buildBurg(i);
  i = i + 1;
  j = j - 2;
  console.log(i);
  if (i == 7) {
    console.log("checkburger!");
    checkBurg();
  }
}

function buildBurg(i) {
  document.getElementById(i + 1).style.position = "absolute";
  document.getElementById(i + 1).style.top = j + "%";
  document.getElementById(i + 1).zIndex = i + 3;
  document.getElementById(i + 1).src = burgzImages[burglist[i]];
}
  function otherdialouges(){
    console.log(k);
document.getElementById("namechange").innerHTML = "YOU";
document.getElementById("changing").innerHTML = otherdialouge[k];
document.getElementById("chat").style.display = "flex";
    k++;
  if (k > 3) {
    document.getElementById("bacc").removeAttribute("onclick", "otherdialouges()");
    document.getElementById("unbacc").removeAttribute("onclick", "otherdialougesdown()");
    function resetAll() {
      for (var x = 0; x < 7; x++) {
        document.getElementById(burglist[x]).classList.remove("clicked");
        document.getElementById(burglist[x]).classList.add("clickable2");
        document.getElementById(burglist[x]).onclick = function () {
          putOn(this);
        }
      }
      
      burglist.splice(0, 7);
      i = 0;
      j = 65;
      document.getElementById("realburg").src = "";
    }
    resetAll();
    offdialouge();
  }
  }
    function otherdialougesdown(){
      console.log(k);
document.getElementById("namechange").innerHTML = "YOU";
document.getElementById("changing").innerHTML = otherdialouge[k-1];
k--;
if (k < 0) {
    k = 0;
    document.getElementById("changing").innerHTML = otherdialouge[k];
    console.log(k);
}
    }
function checkBurg() {
var matchesCorrect = false;
var matchesOld = true;
for (var x = 0; x < 7; x++) {
  if(burglist[x] == correctlist[x]){
    if(x == 6){
    matchesCorrect = true;
      break;
    }
}
  else if(burglist[x] != correctlist[x]){
    for (var y = 0; y < 7; y++) {
  if(burglist[y] == oldcorrectlist[y]){
    continue;
  }
      else if(burglist[y] != oldcorrectlist[y]){
    matchesOld = false;
      break;
      }
    }
    break;  }  
}
  if (matchesCorrect == true){
        for (var x = 1; x < 8; x++) {
    document.getElementById(x).src = "";
    }
  document.getElementById("realburg").src = "images/real.png";
        document.getElementById("realburg").style.position = "absolute";
        document.getElementById("realburg").style.top = 39 + "%";
        document.getElementById("good").play();
        setTimeout(function () {
          window.location.href = "https://jordanisasimp.github.io/Cook-For-Your-Life-Room-4/";
        }, 5000);
  }
   else if (matchesOld == true){
          for (var x = 1; x < 8; x++) {
    document.getElementById(x).src = "";
    }
    document.getElementById("realburg").src = "images/nastypatty.png";
    document.getElementById("realburg").style.position = "absolute";
    document.getElementById("realburg").style.top = 39 + "%";
    document.getElementById("realburg").zIndex = i + 3;
    document.getElementById("fort").volume = 0.4;
    document.getElementById("fort").play();
    k = 0;
    document.getElementById("unbacc").setAttribute("onclick", "otherdialouges()");
    document.getElementById("bacc").setAttribute("onclick", "otherdialougesdown()");
    otherdialouges();
  }
  else{
    for (var x = 1; x < 8; x++) {
    document.getElementById(x).src = "";
    }
    document.getElementById("realburg").src = "images/nastypatty.png";
    document.getElementById("realburg").style.position = "absolute";
    document.getElementById("realburg").style.top = 39 + "%";
    document.getElementById("realburg").zIndex = i + 3;
    document.getElementById("fort").volume = 0.4;
    document.getElementById("fort").play();
    setTimeout(function resetAll() {
      for (var x = 0; x < 7; x++) {
        document.getElementById(burglist[x]).classList.remove("clicked");
        document.getElementById(burglist[x]).classList.add("clickable2");
        document.getElementById(burglist[x]).onclick = function () {
          putOn(this);
        };
      }
      burglist.splice(0, 7);
      i = 0;
      j = 65;
      document.getElementById("realburg").src = "";
    }, 2000);}
}
