const products = [

{
name:"Laptop",
price:50000,
category:"Electronics"
},

{
name:"Mobile",
price:25000,
category:"Electronics"
},

{
name:"Headphone",
price:2000,
category:"Electronics"
},

{
name:"Shoes",
price:3000,
category:"Fashion"
},

{
name:"T-Shirt",
price:1000,
category:"Fashion"
}

];

const productList=document.getElementById("productList");

const search=document.getElementById("search");

const filter=document.getElementById("filter");

displayProducts(products);

function displayProducts(data){

productList.innerHTML="";

data.forEach(product=>{

productList.innerHTML+=`

<div class="card">

<h3>${product.name}</h3>

<p>Price : ₹${product.price}</p>

<p>Category : ${product.category}</p>

</div>

`;

});

}

search.addEventListener("keyup",filterProducts);

filter.addEventListener("change",filterProducts);

function filterProducts(){

let keyword=search.value.toLowerCase();

let category=filter.value;

let filtered=products.filter(product=>{

let matchName=product.name.toLowerCase().includes(keyword);

let matchCategory=category==="All" || product.category===category;

return matchName && matchCategory;

});

displayProducts(filtered);

}

function sortLowToHigh(){

products.sort((a,b)=>a.price-b.price);

filterProducts();

}

function sortHighToLow(){

products.sort((a,b)=>b.price-a.price);

filterProducts();

}