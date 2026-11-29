import { getProducts } from "./data.js"
import { addToCart, toastDisplay } from './shoppingcart.js'

//Event Listeners
document.addEventListener("DOMContentLoaded", async () => {
    let review = document.querySelector("#reviews");
    let reviewBtn = document.querySelector("#reviewBtn");
    let spec = document.querySelector("#specifications");
    let specBtn = document.querySelector("#specBtn");

    //Event listener that brings up the single product view if clicking on a card from the home view or browse view
    document.addEventListener("click", async (e) => {
        const products = await getProducts(); //get the product array
        let productCard = e.target.closest(".product-card-link"); //get the closest element that was clicked
        if (productCard){
            e.preventDefault(); // stop the link from navigating more
            let prodid = productCard.dataset.id; //grab the product id
            prodid = Number(prodid); //convert that id to a number
            let product = products.find(prod => prod.id == prodid); //find the product in the products array
            displaySingleProduct(product); // display that product 
        }
    })
    const products = await getProducts(); //get the product array 
    
    displaySingleProduct(products[0])
    
    specBtn.addEventListener("click", () =>{ //when someone clicks on the specification button 
        spec.classList.remove("hidden"); //unhide the specification html
        review.classList.add("hidden"); //hide the reviews html
    });

    reviewBtn.addEventListener("click", () =>{ //when someone clicks on the review button
        spec.classList.add("hidden"); //hide the specification html
        review.classList.remove("hidden"); //unhide the review html
    });

    //add to cart button from single product view
    let addToCartBtn = document.querySelector("#addToCart");
    addToCartBtn.addEventListener("click", () =>{
        let prodId = Number(addToCartBtn.dataset.id);
        let qtyValue = Number(document.querySelector("#prodQuantity").value);


        addToCart(prodId, qtyValue);
        toastDisplay("Added to cart"); // make a popup appear bottom right corner when adding an item to the cart
    });

    let aboutBtn = document.querySelector("#about-open");
    let aboutDialog = document.querySelector("#about-dialog");

    aboutBtn.addEventListener("click", () =>{ //when someone clicks on the about button open the dialog
        aboutDialog.showModal();
    });

});
    //function that displays a single specified product 
    export function displaySingleProduct(product){
        document.querySelector("#breadcrumb").textContent = `Home > ${product.category} > ${product.title}` // breadcrumb (non functional)

        //Main product view
        //Fill in the skeleton HTML with the provided values
        let img = document.querySelector("#prodImage");
        img.src = product.images[0];
        img.alt = product.title;
        document.querySelector("#prodTitle").textContent = product.title;
        document.querySelector("#SKU").textContent = product.sku;
        document.querySelector("#starRating").textContent = generateStars(product.rating);
        document.querySelector("#productDesc").textContent = product.description;
        document.querySelector("#prodPrice").textContent = `$ ${product.price.toFixed(2)}`;
        if (product.stock > 0) {
            document.querySelector("#stockStatus").textContent = product.availabilityStatus
        } else {
            document.querySelector("#stockStatus").textContent = product.availabilityStatus
        }
        //Specifications
        document.querySelector("#specifications #weight").textContent = `${product.weight} lb`;
        document.querySelector("#specifications #dimensions").textContent = 
            `Width: ${product.dimensions.width }cm Height: ${product.dimensions.height}cm depth: ${product.dimensions.depth}cm`;
        document.querySelector("#warranty").textContent = product.warrantyInformation;
        document.querySelector("#shippingInfo").textContent = product.shippingInformation;
        document.querySelector("#returnPolicy").textContent = product.returnPolicy;

        //Tag Pills
        let pills = document.querySelector("#tagPills"); //select the tagPills HTML 
        pills.innerHTML = "";
        for (let prod of product.tags){
            let span = document.createElement("span"); //create a span element 
            span.textContent = prod; //add the product tag to the span 
            pills.appendChild(span);
        }
        
        //Reviews
        let reviews = document.querySelector("#reviews");
        reviews.innerHTML = ""; //clear previous reviews 
        for(let rev of product.reviews){ //add all the reviews in the product array
            let div = document.createElement("div");
            let date = rev.date;
            date = new Date(date).toLocaleDateString(); 

            let pRating = document.createElement("p");
            let pComment = document.createElement("p");
            let pDate = document.createElement("p");
            let pName = document.createElement("p");
            pRating.textContent = generateStars(rev.rating)
            pComment.textContent = rev.comment;
            pDate.textContent = date;
            pName.textContent = rev.reviewerName;

            div.appendChild(pRating);
            div.appendChild(pComment);
            div.appendChild(pDate);
            div.appendChild(pName);
            reviews.appendChild(div);
        }
        //Add to cart functionality
        document.querySelector("#prodQuantity").value = 1; 
        document.querySelector("#addToCart").dataset.id = product.id;
    }


        //helper functions
    function generateStars(rating){
        let num = Math.round(rating); //round up the value of rating
        let star =  ''; 
        for(let i = 0; i < 5; i++){ //out of 5 stars, add the corresponding stars 
            if (i < num){
                star += "★";
            } else{
                star += "☆";
            }
        }
        return star; //return the star string 
    }

    
