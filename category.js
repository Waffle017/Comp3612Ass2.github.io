import config from './data-minified.json' with { type: 'json' };
import { filterByCategory } from './browse.js'

document.addEventListener("DOMContentLoaded", () =>{
    displayCategory();
    let categoryList = document.querySelector("#category-list");
    categoryList.addEventListener("click", (e)=>{
        let tile = e.target.closest(".category-tile");
        filterByCategory(tile.dataset.category);
    })
});

function createSet(){
    const categorySet = new Set();
    for (let product of config.products){
        categorySet.add(product.category);
    }
    return categorySet;
}


function setCategoryImage(){
    //loop over the set 
    const categoryThumbnails = {};
    for (let category of createSet()){
        let firstProd = config.products.find(product => product.category == category);
        categoryThumbnails[category] = firstProd.thumbnail;

    }
    return categoryThumbnails;
}

function displayCategory(){
    let categoryList = document.querySelector("#category-list");
    categoryList.innerHTML = "";

    const categoryThumbnails = setCategoryImage();
    for (let category in categoryThumbnails){
        let a = document.createElement("a");  
        a.href = "#browse";
        a.className = "category-tile";
        a.dataset.view = "browse";
        a.dataset.category = category;

        let img = document.createElement("img");
        img.src = categoryThumbnails[category];
        img.alt = convertName(category)

        let p = document.createElement("p");
        p.textContent = convertName(category);

        a.appendChild(img);
        a.appendChild(p);
        categoryList.appendChild(a);
    }
}
//Helper Functions
function convertName(name){
    let words = name.split("-");
    let capitalize = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
    let result = capitalize.join(" ");

    return result;
}

