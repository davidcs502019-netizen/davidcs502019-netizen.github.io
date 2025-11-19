const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/Emperor_Penguin_Manchot_empereur.jpg") {
    myImage.setAttribute("src", "images/new-ping.png");
  } else {
    myImage.setAttribute("src", "images/Emperor_Penguin_Manchot_empereur.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Dive Into Linux, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
