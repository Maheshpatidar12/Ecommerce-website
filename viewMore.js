document.addEventListener("DOMContentLoaded", () => {
  let productId = localStorage.getItem("productId");
  let products = JSON.parse(localStorage.getItem("products"));
  let productDetails = document.getElementById("productDetails");

  if (products && productId) {
    let selectedProduct = products.find((v) => {
      return v.id == productId;
    });
    if (selectedProduct) {
      let price = Math.round(selectedProduct.price * 83)
      let discount = (price * (1 - selectedProduct.discountPercentage / 100))
      let discountPrice = Math.round(discount)
      productDetails.innerHTML = `
      <div id="viewMore_detils">
      <div id="viewMore_first">
        <img id="viewMore_img" src="${selectedProduct.thumbnail}" alt="${selectedProduct.title}" />
        
        </div>
            <div id="viewMore_secend">
        <h1>${selectedProduct.title}</h1> <br>
        <p><strong>Brand:</strong> ${selectedProduct.brand}</p> <br>
        <p><strong>Category:</strong> ${selectedProduct.category}</p> <br>
        <p><strong>Description:</strong>${selectedProduct.description}</p> <br>

        
          <strong>Price:₹</strong><del>${price}</del>
          <b>₹${discountPrice}</b> 
          <span>(${selectedProduct.discountPercentage}% OFF)</span> 
        <br><br>
        
        <button id="btn1_section">Add to Cart</button>
        <button id="btn2_section">Back to Home</button>
            </div>
        </div>
      <div id="reviews">
  <h1>Customer reviews</h1>
  <hr>
  ${selectedProduct.reviews.map((review) => {
        return `
        <div id="ratings">${"❤️".repeat(review.rating)}${"🖤".repeat(5 - review.rating)}</div><br>
        <p id="comment">${review.comment}</p><br>
        <p id="nam">By <strong>${review.reviewerName}</strong> on  ${new Date(review.date).toDateString()}</p>
        <hr>`
          ;
      }).join("")
        }
</div>`



      document.getElementById("btn1_section").addEventListener("click", () => {

        addToCart(selectedProduct)
      });
      document.getElementById("btn2_section").addEventListener("click", () => {
        window.location.href = "./Home.html"
      })

    } else {
      productDetails.innerHTML = `<p>No product found</p>`;
    }
  } else {
    productDetails.innerHTML = `<p>Product Not found</p>`;
  }

  // console.log(products);  
  //   console.log(productId);

});

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || []
  cart.push(product)
  localStorage.setItem("cart", JSON.stringify(cart))
  alert("product is added successfully")
}


