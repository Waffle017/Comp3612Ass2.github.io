 
 let productsRequest = null;
 async function loadProducts(){
    let products = localStorage.getItem("products");
    products = JSON.parse(products);
    if (products !== null){ // if the products array is already created don't fetch it again
        return products;
    }else { //if the array hasn't been made yet, fetch it and create the array
        const response = await fetch("https://dummyjson.com/products?limit=100");
        if (!response.ok){ // if the fetch couldn't find the URL console.log the error 
            console.error("Could not load products from fetch");
            return []; // returns an empty array 
        }
        const data = await response.json();
        localStorage.setItem("products", JSON.stringify(data.products)); // save the product array in the event that the user reloads the page
        return data.products;
        
    }

}

export function getProducts(){
    if (productsRequest == null){ // if the array hasn't been made yet 
    productsRequest = loadProducts();
    }
    return productsRequest;
}