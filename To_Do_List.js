let btn = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector("ul");


//----------------------------------------Event Deligation--------------------------------------------------------

// Event Delegation is basically a pattern to handle events efficiently. Instead of adding an event
//  listener to each and every similar element, we can add an event listener to a parent element and 
// call an event on a particular target using the .target property of the event object.

//---------------------------------------------------------------------------------------------------------------


btn.addEventListener("click", function (event) {
    let item = document.createElement("li");
    item.innerText = input.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");
    item.appendChild(delbtn);
    ul.appendChild(item);

    input.value = "";
});


//this method only delete exixting task
//eventListener of already existing element's do not apply on new element which is added even if the new 
//element is of same type as likr  already exixting element, we use Event Deligation


// let delBtns = document.querySelectorAll(".delete");
// for (let delBtn of delBtns) {
//     delBtn.addEventListener("click", function () {
//         let par = this.parentElement;
//         par.remove();
//     });
// }



ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
    }
});


