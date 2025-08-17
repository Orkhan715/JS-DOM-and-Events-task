const myForm =document.querySelector("Form");
const myInput = document.querySelector("input");
const myBtn = document.querySelector(".btn");
const myList = document.querySelector(".list");

myBtn.disabled = !myInput.value.trim();

myInput.addEventListener("input", function() {
    myBtn.disabled = !myInput.value.trim();
}); 

// trim -- removes whitespace from both ends of a string


myForm.addEventListener("submit", function(e) {

    e.preventDefault();



    const listItem = document.createElement("li");
    const inputVal = document.createElement('p');
    const delBtn = document.createElement("button");
    delBtn.textContent = 'X';
    inputVal.innerText = myInput.value;
    listItem.append(inputVal);
    myList.append(listItem);
    listItem.append(delBtn);

    delBtn.addEventListener('click', function() {
        listItem.remove();

    });
    myInput.value = "";
    

});


