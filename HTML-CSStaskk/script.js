const addItemsButton = document.querySelector(".Add-item-button");
const Bgoverlay = document.querySelector(".overlay");
const productsdiv = document.getElementById("productsdiv");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("productForm");
const grid = document.querySelector(".grid-icon");
const flex = document.querySelector(".flex-icon");
const prodName = document.querySelector("#productName");
const prodDesc = document.querySelector("#productDescription");
const savebtn=document.querySelector("#save");
const prodPrice = document.querySelector("#productPrice");
const prodImage = document.querySelector("#productImage");
const prodCategory = document.querySelector("#productCategory");
const flexbtn = document.querySelector(".flex-view-btn");
const gridbtn = document.querySelector(".grid-view-btn");
const authbtn = document.querySelector("#authbtn");
const currRole = localStorage.getItem("loginRole");
const cardsContainer = document.querySelector(".cards-container");
flexbtn.addEventListener("click", () => {
  cardsContainer.classList.remove("grid-view");
  cardsContainer.classList.add("flex-view");
});

gridbtn.addEventListener("click", () => {
  cardsContainer.classList.remove("flex-view");
  cardsContainer.classList.add("grid-view");
});
if (currRole) {
  authbtn.textContent = "Logout";

  authbtn.addEventListener("click", () => {
    localStorage.removeItem("loginRole");
    window.location.href = "login.html";
  });
} else {
  authbtn.textContent = "Login";
  authbtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}
const isAdmin = window.location.pathname.includes("index.html");
if (addItemsButton && isAdmin) {
  addItemsButton.addEventListener("click", () => {
    console.log("Add Product button clicked"); //
    Bgoverlay.classList.remove("hidden");
    productsdiv.classList.remove("hidden");
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    productsdiv.classList.add("hidden");
    Bgoverlay.classList.add("hidden");
    form.reset();
  });
}

if (Bgoverlay) {
  Bgoverlay.addEventListener("click", () => {
    Bgoverlay.classList.add("hidden");
    productsdiv.classList.add("hidden");
    form.reset();
  });
}
function displayProduct(prod) {
  const proddiv = document.createElement("div");
  proddiv.className = "item-card";

  proddiv.innerHTML = `
    <a href="details.html?id=${prod.id}">
      <img src="${prod.image}" alt="${prod.name}" class="product-image"/>
      <h3>${prod.name}</h3>
      <p>${prod.desc}</p>
      <p><strong>Price:</strong> ₹${prod.price}/-</p>
      <p><strong class="categoryOfProduct">${prod.category}</strong></p>
    </a>
   ${
     isAdmin
       ? `<button class="delete-btn" data-id="${prod.id}" title="Delete Product">
           <i class="fas fa-trash"></i>
         </button>
         <button class="edit-btn" data-id="${prod.id}" title="Edit Product">
           <i class="fas fa-edit"></i>
         </button>`
       : ""
   }
  `;
if (isAdmin) {
    const editBtn = proddiv.querySelector(".edit-btn");
    editBtn.addEventListener("click", (e) => {
      e.preventDefault(); // prevent anchor tag click
      openEditModal(prod);
    });
  }
  const section = document.getElementById(`${prod.category}Section`);
  if (section) section.appendChild(proddiv);


  if (isAdmin) {
    const deleteBtn = proddiv.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent redirect
      e.preventDefault(); // prevent redirect
      if (confirm("Are You sure.?")) {
        deleteProduct(prod.id, proddiv);
      }
    });
  }
}
let products = JSON.parse(localStorage.getItem("products")) || [];
products.forEach((prod) => displayProduct(prod));

if (form && isAdmin) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
     const idField = document.getElementById("id").value;
         const index = products.findIndex((item) => item.id === idField);

 if (index !== -1) {
      products[index] = {
        id: idField,
        name: prodName.value,
        desc: prodDesc.value,
        price: prodPrice.value,
        image: prodImage.value,
        category: prodCategory.value,
      };
    }
  
  else {
   const newId = Date.now().toString();
document.getElementById("id").value = newId;

const item = {
  id: newId,
  name: prodName.value,
  desc: prodDesc.value,
  price: prodPrice.value,
  image: prodImage.value,
  category: prodCategory.value,
};

   
    products.push(item);
   
    displayProduct(item);
  }
 localStorage.setItem("products", JSON.stringify(products));
    form.reset();
    productsdiv.classList.add("hidden");
    Bgoverlay.classList.add("hidden");
     location.reload();
  });



function openEditModal(prod) {
  document.querySelector("#id").value = prod.id;
  document.querySelector("#productName").value = prod.name;
  document.querySelector("#productDescription").value = prod.desc;
  document.querySelector("#productPrice").value = prod.price;
  document.querySelector("#productCategory").value = prod.category;
  document.querySelector("#productImage").value = prod.image;
  productsdiv.classList.remove("hidden");
  Bgoverlay.classList.remove("hidden");
}
// savebtn.addEventListener('click',()=>{
  
//   const id = document.querySelector("#id").value;
//   const name = document.querySelector("#productName").value;
//   const desc = document.querySelector("#productDescription").value;
//   const price = document.querySelector("#productPrice").value;
//   const category = document.querySelector("#productCategory").value;
//   const image = document.querySelector("#productImage").value;

//   let products = JSON.parse(localStorage.getItem("products")) || [];
//   const index = products.findIndex((p) => p.id == id);

//   if (index !== -1) {
//     products[index] = { id, name, desc, price, category, image };
//     localStorage.setItem("products", JSON.stringify(products));
//     location.reload(); 
//   }

  
// productsdiv.classList.add("hidden");  Bgoverlay.classList.add("hidden");

// })

function deleteProduct(id, cardElement) {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products = products.filter((p) => p.id !== id);
  localStorage.setItem("products", JSON.stringify(products));

  cardElement.remove();
}

// const section = document.getElementById(`${prod.category}Section`);
// if (section) {
//   section.appendChild(proddiv);
}

window.addEventListener("DOMContentLoaded", () => {
  const flexIcon = document.querySelector(".flex-icon");
  const gridIcon = document.querySelector(".grid-icon");
  const cardsContainer = document.querySelector(".cards-container");

  // Default: Flex view
  cardsContainer.classList.add("flex-view");

  flexIcon.addEventListener("click", () => {
    cardsContainer.classList.remove("grid-view");
    cardsContainer.classList.add("flex-view");
  });

  gridIcon.addEventListener("click", () => {
    cardsContainer.classList.remove("flex-view");
    cardsContainer.classList.add("grid-view");
  });
});
