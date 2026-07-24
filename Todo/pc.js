let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = inp.value;

  let del = document.createElement("button");
  del.innerText = "X";
  del.classList.add("del");

  item.appendChild(del);
  ul.appendChild(item);
  inp.value = "";
});

ul.addEventListener("click", function (event) {
  console.log(event.target.nodeName);
  if (event.target.nodeName == "BUTTON") {
    let liItem = event.target.parentElement;
    liItem.remove()
    console.log("delete");
  }
});
