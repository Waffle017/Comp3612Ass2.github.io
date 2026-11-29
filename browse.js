import { getProducts } from "./data.js"
//function that displays the browse view
function displayBrowse(products){
    let browseResults = document.querySelector("#browse-results");
    let noResults = document.querySelector("#no-results");
    browseResults.innerHTML = "";

    if (products.length == 0){ //show if there is no products matching the results
        noResults.hidden = false;
        return;
    } else {
        noResults.hidden = true; // show all available products
    }

    for(let item of products){ // create the product card 
        let article = document.createElement("article");
        let a = document.createElement("a");
        let prodImg = document.createElement("img");
        let prodH3 = document.createElement("h3");
        let p = document.createElement("p");
        let div = document.createElement("div");
        let span = document.createElement("span");
        let btn = document.createElement("button");

        a.href = "#product";
        a.className = "product-card-link";
        a.dataset.view = "product";
        a.dataset.id = item.id;
        // card image
        
        prodImg.className = "product-card-image";
        prodImg.src = item.thumbnail;
        prodImg.alt = item.title;
        //card title

        prodH3.className = "product-card-title";
        prodH3.textContent = item.title;
        //card category

        p.className = "product-card-category";
        p.textContent = item.category;

        div.className = "product-card-footer";

        span.className = "product-card-footer";
        span.textContent = `$${item.price.toFixed(2)}`

        //add button
        btn.type = "button";
        btn.className = "add-button";
        btn.textContent = "+";
        btn.dataset.id = item.id;
        //append all elements 
        a.appendChild(prodImg);
        a.appendChild(prodH3);

        div.appendChild(span);
        div.appendChild(btn);

        article.appendChild(a);
        article.appendChild(p);
        article.appendChild(div);

        browseResults.appendChild(article);
    }
}
//sort through the filters and only display what was given
async function applyFiltersAndSort(){
    const products = await getProducts(); //get the Array of products
    //Filter inputed name
    let name = document.querySelector("#filter-name"); 
    let filterName = name.value;
    let filteredArr = products.filter(()=>true); //copy all elements from products array
    filterName = filterName.trim(); //remove whitespace
    filterName = filterName.toLowerCase(); //convert to lowercase
    if(filterName != ''){ // if the name isn't empty include all products that have that name 
        filteredArr = filteredArr.filter(item => item.title.toLowerCase().includes(filterName)); //add to the filtered array  
    }
    //Filter Category
    let checkedBoxes = document.querySelectorAll("#filter-categories input:checked")
    let checkBoxesArr = [] //Array of all checked boxes
    for(let box of checkedBoxes){
        checkBoxesArr.push(box.value); //push all the selected boxes in the category filter
    }
    if (checkBoxesArr.length > 0){ // add all checked boxes and filter
        filteredArr = filteredArr.filter(item => checkBoxesArr.includes(item.category));
    }

    //Filter Rating
    let rating = document.querySelector("#filter-rating input:checked");
    let ratingNumber = Number(rating.value); //get the rating value
    if (ratingNumber > 0){ //if the rating value is not 0 (Any rating) then filter accordingly
        filteredArr = filteredArr.filter(item => item.rating >= ratingNumber);
    } 
    
    //Filter Price
    let priceMin = document.querySelector("#filter-price-min");
    let priceMax = document.querySelector("#filter-price-max");

    if (priceMin.value !== ""){ // if the minimum price isn't empty, filter based on inputed amount
        let min = Number(priceMin.value);
        filteredArr = filteredArr.filter(item => item.price >= min);
    }
    if (priceMax.value !== ""){ // if the maximum price isn't empty, filter based on inputed amount
        let max = Number(priceMax.value);
        filteredArr = filteredArr.filter(item => item.price <= max);
    }

    //Sort select
    let select = document.querySelector("#sort-select"); 
    let selectOptions = select.value;

    if (selectOptions == "name"){ //if the sort by is name filter accordingly 
        filteredArr = filteredArr.sort((a,b) => a.title.localeCompare(b.title));
    } else if (selectOptions == "category"){ // if the sort by is category filter according to the categories from Beauty to Mobile Accessories
        filteredArr = filteredArr.sort((a,b) => a.category.localeCompare(b.category));
    } else { //sort by lowest price to highest price
        filteredArr = filteredArr.sort((a,b) => a.price - b.price);
    }

    displayBrowse(filteredArr); //display the browse view
}
//Helper Functions
export function filterByCategory(slug){ // helper function for the category view
    let categoryInput = document.querySelectorAll("#filter-categories input");
    for (let checkboxes of categoryInput){ // for the specified category, check that one as true and the rest false 
        if(checkboxes.value == slug){
            checkboxes.checked = true; //only show the one category (if you select shoes from the category view, then it'll only show shoes)
        } else {
            checkboxes.checked = false;
        }
    }
    clearFilters();
    applyFiltersAndSort();

}
//Function that clears all filters 
function clearFilters(){
    let filterName = document.querySelector("#filter-name");
    let filterPriceMin = document.querySelector("#filter-price-min");
    let filterPriceMax = document.querySelector("#filter-price-max");
    let filterRate = document.querySelector("#filter-rating input");
    if (filterRate.value == "0"){
        filterRate.checked = true;
    } 
    filterName.value = "";
    filterPriceMin.value = "";
    filterPriceMax.value = "";
}

document.addEventListener("DOMContentLoaded", () =>{
    
    //Typing input event handlers
    let filterName = document.querySelector("#filter-name");
    let filterPriceMin = document.querySelector("#filter-price-min");
    let filterPriceMax = document.querySelector("#filter-price-max");
    //Depending on what you type, apply the filters 
    filterName.addEventListener("input", applyFiltersAndSort); 
    filterPriceMin.addEventListener("input", applyFiltersAndSort);
    filterPriceMax.addEventListener("input", applyFiltersAndSort);

    //Selection event handlers
    let filterCat = document.querySelector("#filter-categories");
    let filterRate = document.querySelector("#filter-rating");
    let sortSelect = document.querySelector("#sort-select");
    //If the check boxes change, filter according to whats checked 
    filterCat.addEventListener("change", applyFiltersAndSort);
    filterRate.addEventListener("change", applyFiltersAndSort);
    sortSelect.addEventListener("change", applyFiltersAndSort);

    //Event Handler for "clear all filters"
    let clear = document.querySelector("#clear-all-filters");
    let filterCatInput = document.querySelectorAll("#filter-categories input");
    clear.addEventListener("click", ()=>{
        for (let check of filterCatInput){ //loop through all of the inputs
            check.checked = false; //set all of them to false
        }
        clearFilters();
        applyFiltersAndSort(); 
    });
    applyFiltersAndSort();
})