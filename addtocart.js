let addToPageContainer = document.getElementById("addToPageContainer");
addToPageContainer.classList.add('text-center');

let mainHeadingElement = document.createElement("h1");
mainHeadingElement.textContent = "Add To Cart";
mainHeadingElement.classList.add("col-12");
addToPageContainer.appendChild(mainHeadingElement);

let inputElContainer = document.createElement("div");
inputElContainer.classList.add("text-center", "row");
inputElContainer.classList.add("col-12", "d-flex", "flex-row", "justify-content-center")
let inputEl = document.createElement("input");
inputEl.setAttribute("type", "text");
inputEl.setAttribute("id", "cartItemTextInput");
inputElContainer.appendChild(inputEl);
addToPageContainer.appendChild(inputElContainer);

let labelButtonContainer = document.createElement("div");
let buttonEl = document.createElement("button");
buttonEl.textContent = "Add";
buttonEl.setAttribute("id", "addBtn");
buttonEl.classList.add("btn", "btn-primary", "ml-3");
inputElContainer.appendChild(buttonEl);



let cartItemListEl = document.createElement("p");
cartItemListEl.textContent = "My Cart items";
cartItemListEl.classList.add("col-12", "my-cart-items");
addToPageContainer.appendChild(cartItemListEl);

let itemsContainer = document.createElement("ul");
itemsContainer.classList.add("itemsContainer");
addToPageContainer.appendChild(itemsContainer);

let inputElContent = "";
buttonEl.onclick = function () {
    inputElContent = inputEl.value;
    let listItemEl = document.createElement("li");
    listItemEl.classList.add('items-style');
    listItemEl.textContent = inputElContent;
    itemsContainer.appendChild(listItemEl);
    inputEl.value = "";
}