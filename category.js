import { filterByCategory } from './browse.js'
import { getProducts } from "./data.js"

document.addEventListener("DOMContentLoaded", () =>{
    displayCategory(); 
    let categoryList = document.querySelector("#category-list");
    categoryList.addEventListener("click", (e)=>{ //Event Listener that filters out all products that aren't part of the specified category
        let tile = e.target.closest(".category-tile"); // get the closest clicked element
        filterByCategory(tile.dataset.category); //filter with the provided category
    })
});
// A function that creates a list of categories with no duplicate categories added
function createSet(products){
    const categorySet = new Set();
    for (let product of products){ //loop through the products array and add the first appearance of the category 
        categorySet.add(product.category);
    }
    return categorySet; // returns a Set with all categories 
}

//function that sets the image of the first item in that category
function setCategoryImage(products){
    //loop over the set 
    const categoryThumbnails = {}; //empty array of thumbnails
    for (let category of createSet(products)){ //loop through the categories 
        let firstProd = products.find(product => product.category == category); //find the first product of that category
        categoryThumbnails[category] = firstProd.thumbnail; //add the image to the array 

    }
    return categoryThumbnails; // return the array of thumbnails 
}
//function that displays all the categories into the category view 
async function displayCategory(){
    const products = await getProducts(); // get the products array
    let categoryList = document.querySelector("#category-list"); // clear the previous list
    categoryList.innerHTML = "";

    const categoryThumbnails = setCategoryImage(products); 
    for (let category in categoryThumbnails){ //loop through the category thumbnail array
        let a = document.createElement("a");  //create the html for the category cards
        a.href = "#browse";
        a.className = "category-tile";
        a.dataset.view = "browse";
        a.dataset.category = category;

        let img = document.createElement("img"); // set the image for the card 
        img.src = categoryThumbnails[category];
        img.alt = convertName(category) //alt should match the name of the category

        let p = document.createElement("p"); //the name of the category 
        p.textContent = convertName(category);

        a.appendChild(img);
        a.appendChild(p);
        categoryList.appendChild(a);
    }
}
//Helper Functions
//function that converts the data (ex. mens-shirt) to Mens Shirt 
function convertName(name){
    let words = name.split("-"); //split the word if it has a '-'
    let capitalize = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)); //get the first character of the word and convert it to uppercase
    let result = capitalize.join(" "); //join the words together 

    return result; //return the formatted name 
}

