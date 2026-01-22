// Menu items data
const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    category: 'coffee',
    price: 3.50,
    icon: '☕',
    description: 'Strong and bold single shot'
  },
  {
    id: 2,
    name: 'Cappuccino',
    category: 'coffee',
    price: 4.50,
    icon: '☕',
    description: 'Espresso with steamed milk and foam'
  },
  {
    id: 3,
    name: 'Latte',
    category: 'coffee',
    price: 4.75,
    icon: '☕',
    description: 'Smooth coffee with creamy milk'
  },
  {
    id: 4,
    name: 'Americano',
    category: 'coffee',
    price: 3.75,
    icon: '☕',
    description: 'Espresso shots with hot water'
  },
  {
    id: 5,
    name: 'Mocha',
    category: 'coffee',
    price: 5.00,
    icon: '☕',
    description: 'Coffee with chocolate and milk'
  },
  {
    id: 6,
    name: 'Macchiato',
    category: 'coffee',
    price: 4.25,
    icon: '☕',
    description: 'Espresso with small amount of foam'
  },
  {
    id: 7,
    name: 'Caesar Salad',
    category: 'food',
    price: 8.99,
    icon: '🥗',
    description: 'Fresh romaine with parmesan and croutons'
  },
  {
    id: 8,
    name: 'Croissant',
    category: 'food',
    price: 3.50,
    icon: '🥐',
    description: 'Buttery French pastry'
  },
  {
    id: 9,
    name: 'Sandwich',
    category: 'food',
    price: 7.99,
    icon: '🥪',
    description: 'Fresh ingredients on whole wheat bread'
  },
  {
    id: 10,
    name: 'Bagel',
    category: 'food',
    price: 4.50,
    icon: '🍞',
    description: 'Fresh bagel with cream cheese'
  },
  {
    id: 11,
    name: 'Chocolate Cake',
    category: 'dessert',
    price: 5.99,
    icon: '🍰',
    description: 'Rich and moist chocolate delight'
  },
  {
    id: 12,
    name: 'Cheesecake',
    category: 'dessert',
    price: 6.50,
    icon: '🍰',
    description: 'Creamy New York style cheesecake'
  },
  {
    id: 13,
    name: 'Brownie',
    category: 'dessert',
    price: 4.00,
    icon: '🍫',
    description: 'Fudgy chocolate brownie'
  },
  {
    id: 14,
    name: 'Muffin',
    category: 'dessert',
    price: 3.75,
    icon: '🧁',
    description: 'Blueberry or chocolate chip muffin'
  }
];

// Cart array
let cart = [];

// Initialize menu on page load
document.addEventListener('DOMContentLoaded', () => {
  displayMenu(menuItems);
  setupFilterButtons();
  setupCartIcon();
});

// Display menu items
function displayMenu(items) {
  const menuContainer = document.getElementById('menuItems');
  menuContainer.innerHTML = '';

  items.forEach(item => {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
      <div class="item-image">${item.icon}</div>
      <div class="item-content">
        <span class="item-category">${item.category.toUpperCase()}</span>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-description">${item.description}</p>
        <div class="item-price">$${item.price.toFixed(2)}</div>
        <button class="add-to-cart-btn" onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
    menuContainer.appendChild(menuItem);
  });
}

// Filter menu items
function setupFilterButtons() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        displayMenu(menuItems);
      } else {
        const filtered = menuItems.filter(item => item.category === filter);
        displayMenu(filtered);
      }
    });
  });
}

// Add item to cart
function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  const existingItem = cart.find(i => i.id === itemId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCartCount();
  showNotification(`${item.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

// Setup cart icon click
function setupCartIcon() {
  const cartIcon = document.querySelector('.cart-icon');
  cartIcon.addEventListener('click', openCart);
}

// Open cart modal
function openCart() {
  const modal = document.getElementById('cartModal');
  displayCartItems();
  modal.style.display = 'block';
}

// Close cart modal
function closeCart() {
  const modal = document.getElementById('cartModal');
  modal.style.display = 'none';
}

// Display cart items
function displayCartItems() {
  const cartItemsDiv = document.getElementById('cartItems');
  const totalPriceSpan = document.getElementById('totalPrice');

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
    totalPriceSpan.textContent = '0.00';
    return;
  }

  cartItemsDiv.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-quantity">Quantity: ${item.quantity}</div>
      </div>
      <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
      <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItemsDiv.appendChild(cartItem);
  });

  totalPriceSpan.textContent = total.toFixed(2);
}

// Remove item from cart
function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  updateCartCount();
  displayCartItems();
  showNotification('Item removed from cart');
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--primary-color);
    color: white;
    padding: 15px 25px;
    border-radius: 5px;
    z-index: 3000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
  const modal = document.getElementById('cartModal');
  if (event.target === modal) {
    closeCart();
  }
});


// // let studentlist = ["Arif" , "Shakib" , "Tamim" , "Sojib", "islam"] 


// // let details = {
// //     name: "Ariful islam",
// //     address : "Tongi , Gazipur",
// //     phone : 19378744,
// //     email: "arifa@gmail.com"
// // }
// // console.log(details.email{school:"uttara"});

// // function sum(a,b){
// //    console.log(a+b);

// // }
// // sum(5,7);

// // let sum = function(){

// // }
// // let sum = (a,b)=>{
// //     console.log(a + b);

// // }
// // sum(5,5);

// // const arr= [1 , 3, 2, 5, 4, 7, 5, 5, 6, 9, 8 , 10 , 12 ,15 , 20];

// // let sum = arr.sort((a , b)=>{
// //     return a 
// // })  
// // console.log(sum);


// // let arr = [1 , 3, 2, 5, 4, 7, 5, 5, 6, 9, 8 , 10 , 12 ,15 , 20];


// // console.log(arr.splice(0,3,"59",)

// // const heading = document.querySelector(".heading");

// // const numta = document.querySelector("input") ;

// // const button = document.querySelector("button");

// // const error = document.querySelector(".error");

// // button.addEventListener("click", ()=>{
// //    heading.innerHTML = "";
// //    error.innerHTML = "";

// //    if(!numta.value){
// //     error.innerHTML = "numta number is required";
// //     return
// //    }
// //     for(let i = 1; i< 11; i++){
// //     heading.innerHTML += `${numta.value} X ${i} = ${numta.value * i} <br>`
// // }



// // })

// // const heading = document.querySelector(".heading")
// // const namta = document.querySelector("input")
// // const button = document.querySelector("button")
// // const error = document.querySelector(".error")






// // button.addEventListener("click" ,()=>{
// //    heading.innerHTML = "";
// //    error.innerHTML = "";

// //   if(!namta.value){
// //     error.innerHTML = "input a valid number"
// //     return
// //   }
// //   if(isNaN(namta.value)){
// //     error.innerHTML = "Numta nmaber is required"
// //     return
// //   }
// //   if(namta.value>20){
// //     error.innerHTML = "namta limited 1-20"
// //     return
// //   }


// //    for(let i = 1;i <11; i++){
// //     heading.innerHTML += `${namta.value} X ${i} = ${namta.value * i}<br>`
// // }
// // })

// // const display = document.querySelector(".display")
// // const buttons = document.querySelector(".buttons")

// // buttons.addEventListener("click",function(e){
// //     let btn = e.target.closest ("buttons");
// //     let value = e.target.textContent;

// //     if(value === "c"){
// //         display.innerHTML = "0";
// //     }else if(value === "Del"){
// //         display.textContent = display.textContent.slice(0,-1) || "0";
// //     }else if(value === "="){
// //         let exp = display.textContent.replaceAll("÷","/").replaceAll("x","*").replaceAll("-","-");
// //         let result = eval(exp);
// //         display.textContent= result;
// //     }
// //     else{
// //         if(display.textContent === "0"){
// //             display.textContent = "";
// //         }
// //         display.innerHTML += value;
// //     }
// // })


// // const display = document.querySelector(".display")
// // const buttons = document.querySelector(".buttons")


// // buttons.addEventListener("click",function(e){
// //     let btn = e.target.closest("buttons");
// //     let value = e.target.innerHTML;

// //     if(value === "c"){
// //         display.innerHTML = "0"
// //     }else if(value === "Del"){
// //         display.innerHTML = display.innerHTML.slice(0,-1);
// //     }else if(value === "="){
// //         let exp = display.innerHTML.replaceAll("÷","/").replaceAll("-","-").replaceAll("x","*");
// //         let result = eval(exp);
// //         display.innerHTML = result;
// //     }
// //     else{
// //         if(display.innerHTML === "0"){
// //             display.innerHTML = "";
// //         }
// //         display.innerHTML += value;
// //     }




// // })
// // const fullName = document.querySelector(".fullName")
// // const nameErr = document.querySelector(".nameErr")
// // const email = document.querySelector(".email")
// // const emailErr = document.querySelector(".emailErr")
// // const password = document.querySelector(".password")
// // const passErr = document.querySelector(".passErr")
// // const button = document.querySelector("button")
// // const success = document.querySelector(".success")
// // const passtoggle = document.querySelector (".passtoggle")

// // button.addEventListener("click",(e)=>{
// //   e.preventDefault()

// //   if(!fullName.value){
// //     nameErr.style = "display : block";
// //     nameErr.innerHTML = "full name is required";
// //   }
// //   if(!email.value){
// //     emailErr.style = "display : block";
// //     emailErr.innerHTML = "Email is required";
// //   }
// //   if(!password.value){
// //     passErr.style = "display : block";
// //     passErr.innerHTML = "Password Lagbe"
// //   }
// //   if(fullName.value && email.value && password.value){
// //     success.style = "display : block";
// //     success.innerHTML = "login Successfully";
// //   }
// // })
// // passtoggle.addEventListener("click",()=>{
// //   if(password.type == "password"){
// //     password.type = "text"
// //   }else{
// //     password.type = "password"
// //   }

// // })
// // const fullName = document.querySelector(".fullName")
// // const nameErr = document.querySelector(".nameErr")
// // const email = document.querySelector(".email")
// // const emailErr = document.querySelector(".emailErr")
// // const password = document.querySelector(".password")
// // const passErr = document.querySelector(".passErr")
// // const button = document.querySelector("button")
// // const success = document.querySelector(".success")
// // const passtoggle = document.querySelector (".passtoggle")

// // button.addEventListener("click",(e)=>{
// //    e.preventDefault()

// //    if(!fullName.value){
// //     nameErr.style = "display : block"
// //     nameErr.innerHTML = "Full name is required"
// //    }
// //    if(!email.value){
// //     emailErr.style = "display : block"
// //     emailErr.innerHTML = "email is requied"
// //    }

// //    if(!password.value){
// //     passErr.style = "display : block"
// //     passErr.innerHTML = "Password lagbe"
// //    }

// //    if(fullName.value && email.value && password.value){
// //     success.style = "display : block";
// //      success.innerHTML = "login successfully";
// //    } 


// // })
// // passtoggle.addEventListener("click",()=>{
// //     if(password.type == "password"){
// //         password.type = "text"
// //     }else{
// //         password.type = "password"
// //     }
// // })

// const heading = document.querySelector(".heading")
// const player1 = document.querySelector(".player-1-num")
// const err1 = document.querySelector(".player-1-err")
// const btn1 = document.querySelector(".player-1-btn")

// const player2 = document.querySelector(".player-2-num")
// const err2 = document.querySelector(".player-2-err")
// const btn2 = document.querySelector(".player-2-btn")

// const player3 = document.querySelector(".player-3-num")
// const err3 = document.querySelector(".player-3-err")
// const btn3 = document.querySelector(".player-3-btn")

// btn1.addEventListener("click", () => {
//     err1.innerHTML = "";

//     if (!player1.value) return err1.innerHTML = "input a Number"
//     if (isNaN(player1.value) || player1.value > 10 || player1.value < 1) return err1.innerHTML = "Input a Number between 1-10"


//     // player 1 hide//
//     player1.style.display = "none";
//     err1.style.display = "none"
//     btn1.style.display = "none"
//     heading.innerHTML = "player 2 - you have  <span>3</span> change only"
  
   
     
//     // Player 2 display//
//     player2.style.display = "block";
//     err2.style.display = "block"
//     btn2.style.display = "block"
    
// })
//   let guess2 = 3;

// btn2.addEventListener("click",()=>{
//     err2.innerHTML = "";

//     if(!player2.value)return err2.innerHTML = "please input a number"
//     if(isNaN(player2.value) || player2.value > 10 || player2.value < 1) return err2.innerHTML = "Input a number between 1-10"
    
//     guess2 -= 1;
//     heading.innerHTML = `player 2 - you have <span>${guess2}</span> change only `

    
//     if(guess2 >0){
//         if(player1.value === player2.value){
//             player2.style.display = "none"
//             err2.style.dislay = "none"
//             btn2.style.display = "none"
//             heading.innerHTML = "Player 2 win"
//             heading.style.color = "green"
//         }
         
//     //   if(player2.value != player1.value){
//     //     heading.innerHTML = `player 2 - you have <span>${guess2}</span> change only `   
//     //   }
        
//     }else{
//         player2.style.display = "none"
//         err2.style.dislay = "none"
//         btn2.style.display = "none"
//         heading.innerHTML = "Player 1 win"
//         heading.style.color = "red"
       
//     }
    
//    if(guess2 === 0){
//     // Player 3 display//
//     player3.style.display = "block";
//     err3.style.display = "block"
//     btn3.style.display = "block"
//     heading.innerHTML = "player 3 - you have  <span>3</span> change only"
//    }
   
   
  
 
// })
// let guess3 = 3;

// btn3.addEventListener("click",()=>{
//     err3.innerHTML = "";
//     if(!player3.value)return err3.innerHTML = "please input a number"
//     if(isNaN(player3.value) || player3.value > 10 || player3.value < 1) return err3.innerHTML = "Input a number between 1-10"
//     guess3 -= 1;
//     heading.innerHTML = `player 3 - you have <span>${guess3}</span> change only `   
//     if(guess3 > 0){
//         if(player1.value === player3.value){
//             player3.style.display = "none"
//             err3.style.dislay = "none"
//             btn3.style.display = "none"
//             heading.innerHTML = "Player 3 win"
//             heading.style.color = "green"
//         }   
  
//     }else{
//           player3.style.display = "none"
//             err3.style.dislay = "none"
//             btn3.style.display = "none"
//             heading.innerHTML = "Player 1 win"
            
//     }
// })  