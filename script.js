const products =
JSON.parse(localStorage.getItem("products")) || [];

const tableBody =
document.getElementById("tableBody");

const loading =
document.getElementById("loading");

const message =
document.getElementById("message");

document
.getElementById("scrapeBtn")
.addEventListener("click", scrapeProduct);

function scrapeProduct() {

const url =
document.getElementById("urlInput").value;

if(!url.startsWith("http")){

message.textContent =
"Please enter a valid URL";

return;
}

loading.classList.remove("hidden");

setTimeout(() => {

const product = {

name:
"Sample Product " + (products.length + 1),

price:
Math.floor(Math.random()*5000)+500,

rating:
(Number((Math.random()*5).toFixed(1))),

reviews:
Math.floor(Math.random()*500),

image:
"https://via.placeholder.com/100",

availability:
Math.random()>0.5
? "In Stock"
: "Out of Stock"

};

products.push(product);

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderTable(products);
updateDashboard();

loading.classList.add("hidden");

message.textContent =
"Product extracted successfully.";

},1500);
}

function renderTable(data){

tableBody.innerHTML="";

data.forEach(product => {

tableBody.innerHTML += `
<tr>
<td>
<img src="${product.image}">
</td>
<td>${product.name}</td>
<td>₹${product.price}</td>
<td>${product.rating}</td>
<td>${product.reviews}</td>
<td>${product.availability}</td>
</tr>
`;
});
}

document
.getElementById("searchInput")
.addEventListener("input", function(){

const search =
this.value.toLowerCase();

const filtered =
products.filter(product =>
product.name
.toLowerCase()
.includes(search)
);

renderTable(filtered);

});

document
.getElementById("sortSelect")
.addEventListener("change", function(){

const value = this.value;

let sorted = [...products];

if(value==="price"){
sorted.sort((a,b)=>a.price-b.price);
}

if(value==="rating"){
sorted.sort((a,b)=>b.rating-a.rating);
}

if(value==="name"){
sorted.sort((a,b)=>
a.name.localeCompare(b.name)
);
}

renderTable(sorted);

});

function updateDashboard(){

document.getElementById(
"totalProducts"
).textContent = products.length;

let avg =
products.reduce(
(sum,p)=>sum+p.price,
0
)/products.length || 0;

document.getElementById(
"avgPrice"
).textContent =
"₹"+avg.toFixed(2);

let highest =
products.reduce(
(max,p)=>
p.rating > max.rating
? p
: max,
products[0] || {rating:0}
);

document.getElementById(
"highestRating"
).textContent =
highest.rating || 0;
}

document
.getElementById("downloadCSV")
.addEventListener("click", ()=>{

let csv =
"Name,Price,Rating,Reviews,Availability\n";

products.forEach(product=>{

csv +=
`${product.name},
${product.price},
${product.rating},
${product.reviews},
${product.availability}\n`;

});

const blob =
new Blob([csv],{
type:"text/csv"
});

const link =
document.createElement("a");

link.href =
URL.createObjectURL(blob);

link.download =
"products.csv";

link.click();

});

document
.getElementById("themeToggle")
.addEventListener("click", ()=>{

document.body
.classList.toggle("dark");

});

renderTable(products);
updateDashboard();