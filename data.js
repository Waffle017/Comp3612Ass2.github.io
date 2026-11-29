 
 let productsRequest = null;
 async function loadProducts(){
    let products = localStorage.getItem("products");
    products = JSON.parse(products);
    if (products !== null){
        return products;
    }else {
        const response = await fetch("https://dummyjson.com/products?limit=100");
        if (!response.ok){
            console.error("Could not load products from fetch");
            return [];
        }
        const data = await response.json();
        localStorage.setItem("products", JSON.stringify(data.products));
        return data.products;
        
    }

}

export function getProducts(){
    if (productsRequest == null){
    productsRequest = loadProducts();
    return productsRequest;
    }
}