document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})
function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart"))||[]
    let cartContent=document.getElementById("cartContainer")
    let totalPrice=document.getElementById("totalPrice")

    cartContent.innerHTML=" ";
    let totalBill=0;
    if(cart.length===0){
        cartContent.innerHTML=`<p class="empty-message">your card is empty. Start <span><a href="./home.html">Shopping</a></span></p>`
        totalPrice.innerHTML=""
        
    }
    cart.map((product,i)=>{
        let productElem=document.createElement("div")
        productElem.setAttribute("class","product-info")

        let price=product.price*83
        let discount = (price * (1 - product.discountPercentage / 100))
        let discountPrice = Math.round(discount)
        totalBill += discountPrice;
        productElem.innerHTML=`
        <div id="cart0">
        <div id="cart1">
         <img src="${product.thumbnail}" alt="${product.title}"></div>
                    <div id="cart2">
        <h3>${product.title}</h3>
            <p>Price: ₹${discountPrice}</p>
            <p>Brand: ${product.brand}</p>
            <p>Category: ${product.category}</p>
            <button id="remove" onclick="RemoveFromCart(${i})" >Remove</button>
                    </div>
        </div>
        <hr>
        `
        cartContent.appendChild(productElem);
    })
    totalPrice.innerHTML = `<h3>Total: ₹${Math.round(totalBill)}/-
    <button id="pay">Pay Amount</button></h3>`;
    
}
function RemoveFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    console.log(cart)
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart()
}
