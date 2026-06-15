
// Elements
const shoppingList = document.getElementById("shopping-list");
const itemInput = document.getElementById("item");
const addBtn = document.getElementById("add-btn");

// Saves new item information in list
const saveItem = (event) => {

    // Cache element info
    const clickedBtn = event.target;
    const input = clickedBtn.previousElementSibling;
    const value = input.value;

    // Add updated line item and remove edit line item elements
    addItem(null, value, true, clickedBtn)
    clickedBtn.remove();
    input.remove();
}

// Allows line item to be edited
const editItem = (event) => {

    // Cache elements
    const clickedBtn = event.target;
    const lineItem = clickedBtn.parentElement;
    const buttons = lineItem.querySelectorAll("button");

    // Iterate through buttons in line item and remove from DOM
    for (const btn of buttons) btn.remove();

    // Create edit line item
    const item = lineItem.innerText;
    const editInput = document.createElement("input");
    const saveBtn = document.createElement("button");
    saveBtn.innerText = "Save";
    saveBtn.addEventListener("click", saveItem);
    editInput.value = item;
    lineItem.after(editInput, saveBtn);

    // Remove previous item line item
    lineItem.remove();
}

// removes line item
const removeItem = (event) => {
    const clickedBtn = event.target;
    const lineItem = clickedBtn.parentElement;
    lineItem.remove();
}

// Adds line item based on main input or edit input
// If adding from main input, leave value, insert and prevNode empty
const addItem = (event, value, insert, prevNode) => {

    // Create new item line
    const lineElement = document.createElement("li");
    lineElement.innerText = value ? value : itemInput.value;
    const removeBtn = document.createElement("button");
    const editBtn = document.createElement("button");
    lineElement.appendChild(removeBtn);
    lineElement.appendChild(editBtn);

    // Setup buttons
    removeBtn.innerText = "X";
    editBtn.innerText = "Edit";
    removeBtn.addEventListener("click", removeItem);
    editBtn.addEventListener("click", editItem);
    
    // Reset itemInput value if adding new item
    if (!value) itemInput.value = "";

    // Either insert or append new line item
    if (insert) {
        prevNode.after(lineElement);
    } else {
        shoppingList.appendChild(lineElement);
    }
}

addBtn.addEventListener("click", addItem);