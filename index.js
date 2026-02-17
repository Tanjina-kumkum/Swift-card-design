const productLevel = ()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((data)=>displayLevel(data)
    )
};
const displayLevel =(levels)=>{
const productContainer= document.getElementById("product-container")
productContainer.innerHTML="";
for(let level of levels){

    const btnDiv= document.createElement('div')
    btnDiv.innerHTML= `
    <div class="border-4">
    <img class="w-36 h-16"src="${level.image}" alt="">
    <h1 class="w-80 h-16 font-semibold text-sm">Title: ${level.title}</h1>
     <p class="text-sm">Price: ${level.price}</p>
    <h3>Category: ${level.category}</h3>
    <h4>Rating: ${level.rating.rate}</h4>
    <p class=" text-sm">Details: ${level.description}</p>
    <button class="">Add to cart button</button>
    </div>

    `
    productContainer.append(btnDiv);
}
};
productLevel()