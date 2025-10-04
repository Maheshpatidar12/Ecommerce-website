let products = [];
function fetchData() {
    fetch('https://dummyjson.com/products').then((res) => {
        // console.log(res);
        return res.json();
    }).then((val) => {
        products = val.products
        localStorage.setItem("products", JSON.stringify(products))
        fetchProduct(products)
    })
}
function fetchProduct(product) {
    let output = ""
    product.map((a) => {
        let price=Math.round(a.price*83)
        output += `<div id="card">
        
                <img src="${a.thumbnail}"/>
                <h5>${a.rating}⭐ | ${a.stock}</h5>
                 <h3>${a.title}</h3>
                 <b id="title">${a.category}</b><br>
                 <del>${price}</del>
                 <b></b><span>${a.discountPercentage} OFF!</span>
                 <p>${a.shippingInformation}</p>
                 <button class="viewMore" onclick="viewMore(${a.id})">View more</button>
                </div>`
    })

    document.getElementById("box").innerHTML = output;
}

fetchData();


document.getElementById("searchProduct")
    .addEventListener("input", function searchItem(event) {
        let searchTerm = event.target.value.toLowerCase();
        let filterProduct = products.filter((val) => {
            return (
                val.title.toLowerCase().includes(searchTerm) ||
                val.category.toLowerCase().includes(searchTerm)
            )
        })
        fetchProduct(filterProduct);
    })

    function viewMore(productId) {
  localStorage.setItem("productId", productId);
  window.location.href = "./viewMore.html";
}