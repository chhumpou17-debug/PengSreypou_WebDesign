let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
let item3=container1.children[2];
container2.appendChild(item3);




//  2- Remove item 4
// YOUR CODE !!
container2.firstElementChild.remove();

   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
let item10 = document.createElement("div");
item10.classList.add("item");
item10.textContent = "10";
container3.appendChild(item10);


//  4- Set all items located in a blue container to red
// YOUR CODE !!
document.querySelectorAll(".containerBlue .item").forEach((item) => {
  item.style.color = "red";
});