const handleAddProducts = ()=>{
    const productE1 = document.getElementById("product");
    const quantityE1 = document.getElementById("quantity");

    const product = productE1.value;
    const quantity = quantityE1.value;
    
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

const getCart = ()=>{
    const cart = {}; //empty object 

    return cart ;
}

const addProductToCart = (product, quantity)=>{
    const cart = getCart();
    cart[product] = quantity;
    console.log('cart', cart);
}