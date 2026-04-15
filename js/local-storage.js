const addNumberToLS = () =>{
    const number = Math.ceil(Math.random()*100);

    console.log(number);
    localStorage.setItem('number', number); //ek e number update hobe bar bar
}

const getNumberFromLs =() =>{
    const number = localStorage.getItem('number');
    console.log('from saved local storage', number);
}

const setObjectToLS=()=>{
    const customer = {name: 'rakibul islam', products: 7, pricePerUnit: 45};

    const customerJSON = JSON.stringify(customer);
    //localStorage.setItem('customer', customer);  //thik moto kaj korbe na cause non-primitive data
    localStorage.setItem('customer', customerJSON); //string form of data -> customerJSON
}

const readObjectFromLS=()=>{
    const customerJSON = localStorage.getItem('customer');

    // string pabo, shetake porte parbo na property wise shejonno object a convert korte hobe
    console.log(customerJSON);
    console.log(typeof customerJSON); // string 

    const customerObject = JSON.parse(customerJSON);
    console.log(customerObject); //parse koray full object pabo 
    console.log(typeof customerObject); 

    //object er property access korte hole 
    console.log(customerObject.name);
    console.log(customerObject.products);
}