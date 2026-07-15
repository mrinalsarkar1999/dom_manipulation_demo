// =========================================
// JavaScript DOM Masterclass
// Part 1
// Chapters 2 & 3
// - DOM Selectors
// - Text Manipulation
// - Style Manipulation
// - Class Manipulation
// =========================================

// =========================================
// DOM SELECTORS
// =========================================

const selectorOutput = document.getElementById("selectorOutput");

// Remove previous highlights
function clearHighlights() {
  document.getElementById("heading").classList.remove("highlight");

  document.querySelectorAll(".demo").forEach((para) => {
    para.classList.remove("highlight");
  });
}

// -----------------------------------------
// getElementById()
// -----------------------------------------

document.getElementById("idBtn").addEventListener("click", () => {
  clearHighlights();

  const heading = document.getElementById("heading");

  heading.classList.add("highlight");

  selectorOutput.innerHTML = `
        <h3>getElementById()</h3>
        Selected Element :
        <strong>${heading.innerText}</strong>
    `;
});

// -----------------------------------------
// querySelector()
// -----------------------------------------

document.getElementById("queryBtn").addEventListener("click", () => {
  clearHighlights();

  const para = document.querySelector(".demo");

  para.classList.add("highlight");

  selectorOutput.innerHTML = `
        <h3>querySelector()</h3>
        First matching paragraph selected.
    `;
});

// -----------------------------------------
// querySelectorAll()
// -----------------------------------------

document.getElementById("queryAllBtn").addEventListener("click", () => {
  clearHighlights();

  const paras = document.querySelectorAll(".demo");

  paras.forEach((item) => {
    item.classList.add("highlight");
  });

  selectorOutput.innerHTML = `
        <h3>querySelectorAll()</h3>
        Total Elements :
        <strong>${paras.length}</strong>
    `;
});

// -----------------------------------------
// getElementsByClassName()
// -----------------------------------------

document.getElementById("classBtn").addEventListener("click", () => {
  clearHighlights();

  const collection = document.getElementsByClassName("demo");

  for (let item of collection) {
    item.classList.add("highlight");
  }

  selectorOutput.innerHTML = `
        <h3>getElementsByClassName()</h3>
        HTMLCollection Length :
        <strong>${collection.length}</strong>
    `;
});

// =========================================
// TEXT MANIPULATION
// =========================================

const textHeading = document.getElementById("textHeading");

// -----------------------------------------
// innerText
// -----------------------------------------

document.getElementById("innerTextBtn").addEventListener("click", () => {
  textHeading.innerText = "Changed using innerText";
});

// -----------------------------------------
// innerHTML
// -----------------------------------------

document.getElementById("innerHTMLBtn").addEventListener("click", () => {
  textHeading.innerHTML =
    "<span style='color:crimson;'>Changed using innerHTML</span>";
});

// -----------------------------------------
// textContent
// -----------------------------------------

document.getElementById("textContentBtn").addEventListener("click", () => {
  textHeading.textContent = "<b>Changed using textContent</b>";
});

// =========================================
// STYLE MANIPULATION
// =========================================

const styleBox = document.getElementById("styleBox");

// -----------------------------------------
// Change Text Color
// -----------------------------------------

document.getElementById("colorBtn").addEventListener("click", () => {
  styleBox.style.color = "white";

  styleBox.style.background = "#dc2626";
});

// -----------------------------------------
// Change Background
// -----------------------------------------

document.getElementById("bgBtn").addEventListener("click", () => {
  styleBox.style.background = "#10b981";

  styleBox.style.color = "white";
});

// -----------------------------------------
// Increase Font Size
// -----------------------------------------

document.getElementById("sizeBtn").addEventListener("click", () => {
  styleBox.style.fontSize = "34px";

  styleBox.style.fontWeight = "bold";
});

// -----------------------------------------
// Hide Element
// -----------------------------------------

document.getElementById("hideBtn").addEventListener("click", () => {
  styleBox.style.display = "none";
});

// -----------------------------------------
// Show Element
// -----------------------------------------

document.getElementById("showBtn").addEventListener("click", () => {
  styleBox.style.display = "block";
});

// =========================================
// CLASS MANIPULATION
// =========================================

const card = document.getElementById("card");

const classOutput = document.getElementById("classOutput");

// -----------------------------------------
// Add Class
// -----------------------------------------

document.getElementById("addClassBtn").addEventListener("click", () => {
  card.classList.add("active");

  classOutput.innerHTML = "<strong>active</strong> class added.";
});

// -----------------------------------------
// Remove Class
// -----------------------------------------

document.getElementById("removeClassBtn").addEventListener("click", () => {
  card.classList.remove("active");

  classOutput.innerHTML = "<strong>active</strong> class removed.";
});

// -----------------------------------------
// Toggle Class
// -----------------------------------------

document.getElementById("toggleClassBtn").addEventListener("click", () => {
  card.classList.toggle("active");

  classOutput.innerHTML = "<strong>active</strong> class toggled.";
});

// -----------------------------------------
// Contains
// -----------------------------------------

document.getElementById("containsBtn").addEventListener("click", () => {
  if (card.classList.contains("active")) {
    classOutput.innerHTML =
      "Result : TRUE ✅<br>The card contains the <strong>active</strong> class.";
  } else {
    classOutput.innerHTML =
      "Result : FALSE ❌<br>The card does not contain the <strong>active</strong> class.";
  }
});

// =========================================
// Console Message
// =========================================

console.log("DOM Masterclass - Part 1 Loaded Successfully 🚀");

// =========================================
// JavaScript DOM Masterclass
// Part 2
// Chapters 3 & 4
// - Attributes
// - Creating Elements
// - Removing Elements
// - DOM Events
// =========================================

// =========================================
// ATTRIBUTES
// =========================================

const image = document.getElementById("image");
const attributeOutput = document.getElementById("attributeOutput");

// -----------------------------------------
// Get Attribute
// -----------------------------------------

document.getElementById("getAttrBtn").addEventListener("click", () => {
  attributeOutput.innerHTML = `
        <strong>Image Source:</strong><br>
        ${image.getAttribute("src")}
    `;
});

// -----------------------------------------
// Set Attribute
// -----------------------------------------

document.getElementById("setAttrBtn").addEventListener("click", () => {
  image.setAttribute("width", "350");

  attributeOutput.innerHTML = "Width attribute set to <strong>350px</strong>";
});

// -----------------------------------------
// Remove Attribute
// -----------------------------------------

document.getElementById("removeAttrBtn").addEventListener("click", () => {
  image.removeAttribute("width");

  attributeOutput.innerHTML = "Width attribute removed.";
});

// -----------------------------------------
// Change Image
// -----------------------------------------

document.getElementById("changeImageBtn").addEventListener("click", () => {
  image.src =
    "https://picsum.photos/300?random=" + Math.floor(Math.random() * 1000);

  attributeOutput.innerHTML = "Image source changed.";
});

// =========================================
// CREATE / REMOVE ELEMENTS
// =========================================

const fruitList = document.getElementById("fruitList");

// -----------------------------------------
// Append
// -----------------------------------------

document.getElementById("appendBtn").addEventListener("click", () => {
  const fruit = document.createElement("li");

  fruit.innerText = "Orange";

  fruitList.append(fruit);
});

// -----------------------------------------
// Prepend
// -----------------------------------------

document.getElementById("prependBtn").addEventListener("click", () => {
  const fruit = document.createElement("li");

  fruit.innerText = "Mango";

  fruitList.prepend(fruit);
});

// -----------------------------------------
// Remove Last
// -----------------------------------------

document.getElementById("removeBtn").addEventListener("click", () => {
  if (fruitList.lastElementChild) {
    fruitList.lastElementChild.remove();
  }
});

// -----------------------------------------
// Replace First
// -----------------------------------------

document.getElementById("replaceBtn").addEventListener("click", () => {
  if (fruitList.firstElementChild) {
    const newFruit = document.createElement("li");

    newFruit.innerText = "Pineapple";

    fruitList.replaceChild(newFruit, fruitList.firstElementChild);
  }
});

// =========================================
// EVENTS
// =========================================

const eventOutput = document.getElementById("eventOutput");

const eventBtn = document.getElementById("eventBtn");

const dblBtn = document.getElementById("dblBtn");

const input = document.getElementById("name");

// -----------------------------------------
// Click Event
// -----------------------------------------

eventBtn.addEventListener("click", (event) => {
  eventOutput.innerHTML = `
        Click Event Triggered <br><br>

        Target :
        <strong>${event.target.innerText}</strong>
    `;
});

// -----------------------------------------
// Double Click
// -----------------------------------------

dblBtn.addEventListener("dblclick", (event) => {
  eventOutput.innerHTML = `
        Double Click Detected!<br><br>

        Target :
        <strong>${event.target.innerText}</strong>
    `;
});

// -----------------------------------------
// Mouse Over
// -----------------------------------------

eventBtn.addEventListener("mouseover", () => {
  eventBtn.style.background = "#16a34a";

  eventOutput.innerHTML = "Mouse entered the button.";
});

// -----------------------------------------
// Mouse Out
// -----------------------------------------

eventBtn.addEventListener("mouseout", () => {
  eventBtn.style.background = "#4f46e5";

  eventOutput.innerHTML = "Mouse left the button.";
});

// =========================================
// INPUT EVENTS
// =========================================

// -----------------------------------------
// Input
// -----------------------------------------

input.addEventListener("input", (event) => {
  eventOutput.innerHTML = `
        You are typing...<br><br>

        Value :
        <strong>${event.target.value}</strong>
    `;
});

// -----------------------------------------
// Focus
// -----------------------------------------

input.addEventListener("focus", () => {
  input.style.background = "#eef2ff";

  eventOutput.innerHTML = "Input field focused.";
});

// -----------------------------------------
// Blur
// -----------------------------------------

input.addEventListener("blur", () => {
  input.style.background = "white";

  eventOutput.innerHTML = "Input field lost focus.";
});

// =========================================
// KEYBOARD EVENTS
// =========================================

// -----------------------------------------
// Key Down
// -----------------------------------------

input.addEventListener("keydown", (event) => {
  console.log("Key Down :", event.key);
});

// -----------------------------------------
// Key Up
// -----------------------------------------

input.addEventListener("keyup", (event) => {
  console.log("Key Up :", event.key);
});

// =========================================
// BONUS
// Reset Highlights
// =========================================

function resetHighlights() {
  document.querySelectorAll(".highlight").forEach((item) => {
    item.classList.remove("highlight");
  });
}

// =========================================
// Console
// =========================================

console.log("DOM Masterclass Part 2 Loaded Successfully 🚀");

alert(
  "Welcome to the JavaScript DOM Masterclass!\n\nExplore each section and interact with the examples.",
);
