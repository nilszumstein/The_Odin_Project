const container = document.querySelector("#mainContainer");
const title = document.createElement("h1");
const input = document.createElement("input");
const buttonToAdd = document.createElement("button");
const itemlist = document.createElement("ul");
const buttonToDelete = document.createElement("button");

title.textContent = "My Shopping List";
buttonToAdd.textContent = "Dieses Element hinzufügen";
buttonToDelete.textContent = "Die lieste löschen";







container.appendChild(title)
container.appendChild(input)
container.appendChild(buttonToAdd)
container.appendChild(buttonToDelete)
container.appendChild(itemlist)



buttonToAdd.addEventListener("click", addElement)
buttonToDelete.addEventListener("click", deleteAll)
function addElement(){
    let zwischenspeichern = input.value;
    input.value = "";
    const li = document.createElement("li");
    li.textContent = zwischenspeichern;
    itemlist.appendChild(li)
}
function deleteAll(){
    while (itemlist.firstChild){
        itemlist.removeChild(itemlist.firstChild);
    }
}




