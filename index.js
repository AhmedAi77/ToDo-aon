
//ask browser about somting saved under notes convert it to arry of opject  if not empty array

let arr = JSON.parse(localStorage.getItem("notes")) || [];


//defin elements by html id and use them in js
const inputField = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const list = document.getElementById("list");


//function to render notes on the page
function renderNotes() {

//clear existing notes to avoid duplication
  list.innerHTML = "";

  //loop through arr and create html for each note
  arr.forEach((item, index) => {
    list.innerHTML += `
      <div class="note" data-index="${index}">
        <p class="note-text">${item.note}</p>
        <button class="delete-btn">X</button>
      </div>
    `;
  });
//update total count of notes
  updateTotal();
}

//function to save notes to local storage
function saveNotes() {

  //convert arr to string and save it under note
  localStorage.setItem("notes", JSON.stringify(arr));


}

//event listener for add task button click 
addTaskBtn.addEventListener("click", function () {
  //get text from input field and trim whitespace
  const text = inputField.value.trim();
  //if text is empty do nothing
  if (!text) return;
//add new note to arr
  arr.push({ note: text });
  saveNotes();
  renderNotes();
//clear input field
  inputField.value = "";
});


//event listener for delete button click using event delegation
list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    //get index of note to be deleted from data attribute randernote function from innerhtml 

    const noteElement = e.target.parentElement; // get the div
    const index = noteElement.dataset.index; // get the index dataset gets data-index value

    arr.splice(index, 1); //remove note from arr
    saveNotes(); //update local storage
    renderNotes();//update the displayed notes
  }
});

renderNotes();

//function to update total count of notes
function updateTotal() {
  const totalElement = document.getElementById("total-count");//from html
  totalElement.textContent = list.childElementCount; //count of child elements in list
}
