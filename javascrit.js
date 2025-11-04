const btncart = document.querySelector('.container-icon')
const containerCartProducts = document.querySelector('.container-cart-products')

btncart.addEventListener('click', () =>{
    containerCartProducts.classList.toggle('hidden-cart')
})
