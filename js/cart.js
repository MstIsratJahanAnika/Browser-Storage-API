const handleAddProducts = ()=>{
    const productE1 = document.getElementById("product"); //input field-1
    const quantityE1 = document.getElementById("quantity"); //input field-2

    const product = productE1.value;
    const quantity = parseInt(quantityE1.value); //quantity er value in int
    
    console.log('product add', product, quantity);

    displayProducts(product, quantity);
    addProductToCart(product, quantity);

    // input filed clear hoye jaoar jonno 
    productE1.value = "";
    quantityE1.value = "";
}

const displayProducts = (productName, quantityNum)=>{
    // create element 
    const li = document.createElement('li');
    li.innerText = `${productName}: ${quantityNum}`;

    // get the ul
    const ul = document.getElementById("products-container");
    ul.appendChild(li);
}

const addProductToCart = (product, quantity)=>{
    const cart = getCart();
    // ek e key er value change korle old er shathe add hobe or update hobe 
    if(cart[product]){
        cart[product] = cart[product] + quantity; // jhamela korbe 
    }
    else{
        cart[product] = quantity;
    }
    console.log('cart', cart);

    const cartJSON = JSON.stringify(cart);//string a convert 
    localStorage.setItem('cart', cartJSON); //localStorage a string akare save korte hobe
}

const getCart = ()=>{
    let cart = {}; //empty object 

    // local storage a jodi kono object(string hishebe LS a stored thake) thake, cartJSON nam deya hoyeche shetake 
    const cartJSON = localStorage.getItem('cart'); //key name diye get korte hobe 
    // console.log(cartJSON);

    if(cartJSON){
        cart = JSON.parse(cartJSON); //string ke paoar pore shetake object a korte hobe
    }

    return cart ;
}

// display products from local storage 
const displayStoredProductsFromLS = ()=>{
    const cart= getCart();
    for(const product in cart){

        const quantity = cart[product];
        console.log(product, quantity);
        displayProducts(product, quantity);
    }
}
displayStoredProductsFromLS();
/**
 * to save object/array in the local storage
 * 1. to convert the object into JSON string using JSON.stringify()
 * 2. localStorage.setItem()
 */

/**
 * to get object/array from the local storage
 * 1. get the item form local storage and it will be in JSON string
 * 2. convert the string in object in js using JSON.parse()
 */