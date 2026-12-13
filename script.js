let cartCount=0
let cartTotal=0

function formatPrice(amount){
    return `${amount.toLocaleString('fa-IR')} تومان`
}

const badge = document.querySelector('#headerCartCount')
const addButtons = document.querySelectorAll('.add-btn')

function handleAddClick(event){
    const button = event.currentTarget
    const price = Number(button.dataset.price)

    cartCount = cartCount + 1
    cartTotal = cartTotal + price

    badge.textContent = cartCount.toLocaleString('fa-IR')
    badge.style.display = ''

    addButtons.forEach((button) => {
        button.addEventListener('click', handleAddClick)
    })
}