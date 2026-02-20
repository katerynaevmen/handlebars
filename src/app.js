
import footbal from "./footbal.json";
import templatefootbal from "./template-footbal.hbs";
console.log(templatefootbal);


const listRef = document.querySelector(".list");
// listRef.innerHTML = templatefootbal({footbal});
function createitemsmarkup (array) {
    const item = array.map(({name, image, team, position, rating}) => {
        return `      <li class="item">
        <img src="${image}" alt="${name}" width="300px" class="image">
        <h2 class="title">${name}</h2>
        <h3 class="subtitle">${team}</h3>
        <p class="text">${position}</p>
        <p class="num">${rating}</p>
    </li> `
    }).join("")
    listRef.innerHTML = item;
}

createitemsmarkup(footbal);