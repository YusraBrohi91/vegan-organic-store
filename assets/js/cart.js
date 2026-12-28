let cart = JSON.parse(localStorage.getItem("veganFreshCart")) || [];

function saveCart() {
    localStorage.setItem("veganFreshCart", JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

 const existingProduct = cart.find(item => item.id === productId);
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
        ...product,
            quantity: 1
        });
    }
saveCart();
    alert(product.name + " added to cart!");
}
function getCartCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}
function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}
