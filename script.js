// <<<<<<< HEAD
// =======

// >>>>>>> 3f558d515020005bd0bca898717feb1fe6f95b38
let navbar = document.getElementById("navbar");
let logo = document.getElementById("logo");
let navLink1 = document.getElementById("nav-links");
let navLink2 = document.getElementById("nav-links-two");
let navLink3 = document.getElementById("nav-links-three");
let navLink4 = document.getElementById("nav-links-four");
let navLink5 = document.getElementById("nav-links-five");
let navLink6 = document.getElementById("nav-links-six");
let navLink7 = document.getElementById("nav-links-seven");

function increaseNavbarWidth() {
  navbar.style.width = "250px";
  navLink1.innerHTML = ` <i class="ri-dashboard-line"></i>Dashboard`;
  navLink2.innerHTML = `<i class="ri-file-list-3-line"></i> Orders`;
  navLink3.innerHTML = `<i class="ri-price-tag-3-line"></i>Price`;
  navLink4.innerHTML = `<i class="ri-box-1-line"></i>Inventory`;
  navLink5.innerHTML = `<i class="ri-add-large-fill"></i>Purchase Order`;
  navLink6.innerHTML = `<i class="ri-wallet-line"></i>Finance`;
  navLink7.innerHTML = `<i class="ri-user-line"></i>Customers`;
}

function decreaseNavbarWidth() {
  navbar.style.width = "50px";
  logo.innerHTML = `<i class="ri-dashboard-line"></i>`;
  navLink1.innerHTML = ` <i class="ri-dashboard-line"></i>`;
  navLink2.innerHTML = `<i class="ri-file-list-3-line"></i>`;
  navLink3.innerHTML = `<i class="ri-price-tag-3-line"></i>`;
  navLink4.innerHTML = `<i class="ri-box-1-line"></i>`;
  navLink5.innerHTML = `<i class="ri-add-large-fill"></i>`;
  navLink6.innerHTML = `<i class="ri-wallet-line"></i>`;
  navLink7.innerHTML = `<i class="ri-user-line"></i>`;
}

//navlink hover effect
// navLink1.addEventListener("mouseenter", increaseNavbarWidth);
// navLink1.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink2.addEventListener("mouseenter", increaseNavbarWidth);
// navLink2.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink3.addEventListener("mouseenter", increaseNavbarWidth);
// navLink3.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink4.addEventListener("mouseenter", increaseNavbarWidth);
// navLink4.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink5.addEventListener("mouseenter", increaseNavbarWidth);
// navLink5.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink6.addEventListener("mouseenter", increaseNavbarWidth);
// navLink6.addEventListener("mouseleave", decreaseNavbarWidth);
// navLink7.addEventListener("mouseenter", increaseNavbarWidth);
// navLink7.addEventListener("mouseleave", decreaseNavbarWidth);

increaseNavbarWidth();
navbar.addEventListener("mouseenter", increaseNavbarWidth);
navbar.addEventListener("mouseleave", decreaseNavbarWidth);

const now = new Date();

const dayName = now.toLocaleDateString("en-US", { weekday: "short" });
const daynum = now.getDate();
const monthName = now.toLocaleDateString("en-US", { month: "long" });
const year = now.getFullYear();

let dateDisplay = document.getElementById("dateDisplay");
todayDateText = `${dayName}, ${daynum} ${monthName} ${year}`;
dateDisplay.textContent = todayDateText;

// this javascript file contains the code for the navbar hover effect
// that makes it increase the width by 250px from 50px.
//
// and also the date time code on the dashboard.
//

// Switching the main content
// from dashboard to orders and so on like that
function switchMainContent(link, container) {
  let navLinks = document.querySelectorAll(".nav-link");
  let containers = document.querySelectorAll(".content-container");
  let currentLink = document.getElementsByClassName(link);
  let containerToBeOpened = document.getElementById(container);
  let containerName = document.getElementById("content-name");
  navLinks.forEach((nav) => {
    nav.className = "";
  });
  containers.forEach((con) => {
    con.style.display = "none";
  });

  if (link == ".dashboard-link") {
    containerName.textContent = "Dashboard";
  } else if (link == ".orders-link") {
    containerName.textContent = "Orders";
  } else if (link == ".price-link") {
    containerName.textContent = "Price";
  } else if (link == ".inventory-link") {
    containerName.textContent = "Inventory";
  } else if (link == ".purchase-orders-link") {
    containerName.textContent = "Purchase";
  } else if (link == ".finance-link") {
    containerName.textContent = "Finance";
  } else if (link == ".manage-account-link") {
    containerName.textContent = "Manage Account";
  } else if (link == ".customer-link") {
    containerName.textContent = "Customers";
  } else {
    containerName.textContent = "Create Order";
  }

  // currentLink.className = "nav-link-active";
  containerToBeOpened.style.display = "grid";
}


// FOR NOW I'VE ADDED TWO FUNCTIONS generateReceipt() AND closeGeneratedReceipt() THE GENERATE RECIPTS FOR NOW JUST POPS UP THE RECEIPT CONTAINER, WHILE THE CLOSE REMVES IT, TMRW I'LL ADD OBJECTS THAT'LL MAKE IT THAT WHICH EVER LIST ON THE ORDERS LIST I CLICK ON, THE RECEPT GENERATED WILL MATCH THE INFO ON THE LIST OUTSIDE, I'VE DONE RESEARCH AND I'LL USE AN OBEJCT, THEN LATER, WHEN I CONNECT IT TO MY BACKEND JUST LIKE THE CHARTS DAATM, I'LL STRUCTURE THE DATA IN THE BACKENED SO IT'LL MATCH IT EXCATLY. I'M USING THE LINK: https://www.google.com/search?q=I+have+an+object%2C+with+multiple+name+and+email%2C+and+I+want+it+ot+be+in+each+list+in+html&sca_esv=9e40641db8ba5a4c&sxsrf=AKL5yDiup8QUYGbdmd3C_D3DKlzr-G7LDg%3A1794865431416&ei=F3n7aqX1GMmbhbIPhO7voAk&biw=1280&bih=585&uact=5&oq=I+have+an+object%2C+with+multiple+name+and+email%2C+and+I+want+it+ot+be+in+each+list+in+html&gs_lp=Egxnd3Mtd2l6LXNlcnAiWEkgaGF2ZSBhbiBvYmplY3QsIHdpdGggbXVsdGlwbGUgbmFtZSBhbmQgZW1haWwsIGFuZCBJIHdhbnQgaXQgb3QgYmUgaW4gZWFjaCBsaXN0IGluIGh0bWxIvosCUPkFWLOHAnAEeACQAQCYAagCoAHWJqoBBDItMjC4AQPIAQD4AQGYAgagAsEEwgIHECMYsAMYJ8ICBBAhGAqYAwCIBgGQBgGSBwU0LjAuMqAHn0KyBwMyLTK4B6wEwgcFMC41LjHIBw-ACAE&sclient=gws-wiz-serp&mstk=AUtExfBIQIog6djC7Kr2CNl1Wcz9I_W3OO_yfvOP18I4--UkfvTgRph7na9UrUkH7uenGqbVPUfzd__grwwrCWdZl7CKWlt1Q2zVc4J559LcknfDplF4GTELOVpYmrbpKWVxvO6AwJvHeLzsYUWYoYJ8ncDlxdJL8WOrm2zDhuzfepBFjJgk3LWHU-tdBWQu4bSVMeHX5MHKO148YlhvepUk9Om6z-h9OM0JfrqUFt2s_h2WjJWqxFn4Iypa7-upPWQiNvfbUg1QLRUXmN74c-ZnvNlO_8ryQrJb2NjURtXp0IBulkI6JA&csuir=1&udm=50&aioh=3&mtid=R3n7auquHueshbIPxavEaQ#aof=1
//  AS A GUIDE. SEE U TMRW

// =======
// this javascript file contains the code for the navbar hover effect
// ans also the date time code on the dashboard.
// >>>>>>> 3f558d515020005bd0bca898717feb1fe6f95b38

// DrinkData = [
//   {
//     id: "001",
//     name: "Heineken 60cl",
//     costPrice: 13000,
//     firstPrice: 16500,
//     secondPrice: 16000,
//     thridPrice: 15500,
//     amountAvailable: 126,
//   },
//   {
//     id: "002",
//     name: "Legend",
//     costPrice: 13000,
//     firstPrice: 14000,
//     secondPrice: 14500,
//     thridPrice: 13500,
//     amountAvailable: 98,
//   },
//   {
//     id: "003",
//     name: "Amstel Malta",
//     costPrice: 12250,
//     firstPrice: 16000,
//     secondPrice: 16500,
//     thridPrice: 15900,
//     amountAvailable: 60,
//   },
// ];

// function showPrices() {
//   const cnt = document.getElementById("itb");

//   cnt.innerHTML += DrinkData.map(
//     (dd) => `
//     <div class="tl">
//       <div>
//       <span>${dd.name}</span>
//       <span>${dd.id}</span>
//       <span>${dd.firstPrice}</span>
//       <span>${dd.secondPrice}</span>
//       <span>${dd.thridPrice}</span>
//       </div>
//       <div class="change-price-cnt">
//         <input type="number" placeholder="Price One (₦)">
//         <input type="number" placeholder="Price Two (₦)">
//         <input type="number" placeholder="Price Three (₦)">
//         <button>Save Changes</button>
//       </div>
//     </div>
//     `,
//   ).join("");

//   // cnt.appendChild(apx);
// }
// showPrices();

let DrinkData = [
  {
    id: "001",
    name: "Heineken 60cl",
    costPrice: 13000,
    firstPrice: 16500,
    secondPrice: 16000,
    thridPrice: 15500,
    amountAvailable: 20,
  },
  {
    id: "002",
    name: "Legend",
    costPrice: 13000,
    firstPrice: 14000,
    secondPrice: 14500,
    thridPrice: 13500,
    amountAvailable: 20,
  },
  {
    id: "003",
    name: "Amstel Malta",
    costPrice: 12250,
    firstPrice: 16000,
    secondPrice: 16500,
    thridPrice: 15900,
    amountAvailable: 20,
  },
];

function showPrices() {
  // Find the HTML element that will contain the price table.
  const cnt = document.getElementById("itb");

  // Convert each DrinkData item into editable HTML and join all items
  // into one string before replacing the container's contents.
  cnt.innerHTML = DrinkData.map(
    (dd) => `

    <div class="tl">

      <div>
        <span>${dd.name}</span>
        <span>${dd.id}</span>
        <span>${dd.firstPrice}</span>
        <span>${dd.secondPrice}</span>
        <span>${dd.thridPrice}</span>
      </div>

      <div class="change-price-cnt">

        <input 
          type="number" 
          id="price1-${dd.id}"
          value="${dd.firstPrice}"
          placeholder="Price One (₦)"
        >

        <input 
          type="number" 
          id="price2-${dd.id}"
          value="${dd.secondPrice}"
          placeholder="Price Two (₦)"
        >

        <input 
          type="number" 
          id="price3-${dd.id}"
          value="${dd.thridPrice}"
          placeholder="Price Three (₦)"
        >

        <button onclick="savePrice('${dd.id}')">
          Save Changes
        </button>

      </div>

    </div>

  `,
  ).join("");
}

// Combined price-saving function
function savePrice(id) {
  // Find the product whose Save Changes button was clicked.
  const product = DrinkData.find((dd) => dd.id === id);

  // Stop safely if no product with this ID exists.
  if (!product) return;

  // Read the three edited prices and convert their text values to numbers.
  const price1 = Number(document.getElementById(`price1-${id}`).value);
  const price2 = Number(document.getElementById(`price2-${id}`).value);
  const price3 = Number(document.getElementById(`price3-${id}`).value);

  // Validate that all prices are positive, finite numbers.
  if (
    price1 <= 0 ||
    price2 <= 0 ||
    price3 <= 0 ||
    !Number.isFinite(price1) ||
    !Number.isFinite(price2) ||
    !Number.isFinite(price3)
  ) {
    alert("Please enter valid prices.");
    return;
  }

  // Update product prices
  product.firstPrice = price1;
  product.secondPrice = price2;
  product.thridPrice = price3;

  // Refresh the product display
  showPrices();

  alert("Prices updated successfully!");
}

showPrices();

function showInventoryItems() {
  const inventoryItemsCnt = document.getElementById("inventory-container");
  inventoryItemsCnt.innerHTML = DrinkData.map(
    (dd) =>
      `
    <div class="tl">                                 
        <span>${dd.name}</span>
        <span></span>
        <span></span>
        <span></span>
        <span>${dd.amountAvailable}</span>
    </div>     
    `,
  ).join("");
}

showInventoryItems();

// CUSTOMER SECTION SCRIPT
// this section contiains the script for displaying the customers records and adding new customers
let customersData = [
  {
    CustomerID: "CUS001",
    CustomerName: "Blake Resort",
    CustomerPhoneNumber: "080XXXXXXXXX",
    CutomerAdress: "1346 Ahmadu Bello Way, Garki 2, Federal Capital Territory",
    CutomerRevenue: 0,
    CutomerOrder: 0,
  },
];

function showCustomers() {
  let customerContainer = document.getElementById("customer-table-cnt");

  customerContainer.innerHTML = customersData.map(
      (cus) =>
        `
  <div class="cit-row" >
                                    <div class="cit-row-l">
                                        <span>${cus.CustomerName}</span>
                                        <p>${cus.CustomerPhoneNumber}</p>
                                        <p><i class="fa-solid fa-location-dot"></i> ${cus.CutomerAdress}</p>
                                    </div>
                                    <div class="cit-row-r">
                                        <span>₦ ${cus.CutomerRevenue.toLocaleString('en-US')}</span>
                                        <span>${cus.CutomerOrder} Orders</span>
                                    </div>
                                </div>

  `,
    )
    .join(" ");
}

function totalCustomers(){
  let cusLength = customersData.length
  let cusText = document.getElementById('customer-number-text');
  cusText.innerText = cusLength;
}

totalCustomers()

// Add Customers Form
document.getElementById("customer-content").addEventListener("submit", (e) => {
  if (e.target.id !== "customer-form") return;

  e.preventDefault();

  let cName = document.getElementById("cus-name-input").value;
  let cPhoneNumber = document.getElementById("cus-phone-input").value;
  let cAddress = document.getElementById("cus-address-input").value;
  let id = "CUS" + String(customersData.length + 1).padStart(3, "0");
  let rv = 0;
  let odr = 0;

  customersData.push({
    CustomerID: id,
    CustomerName: cName,
    CustomerPhoneNumber: cPhoneNumber,
    CutomerAdress: cAddress,
    CutomerRevenue: rv,
    CutomerOrder: odr,
  });

  e.target.reset();
  showCustomers();
  COShowCustomers();
  console.log(customersData);
  totalCustomers()
});

showCustomers();

// document.getElementById("sales-btn").addEventListener('click', () => {
//   document.body.style.backgroundColor = "red";
// })
// Sales Button
document.querySelectorAll(".sales-btn").forEach((sb) => {
  sb.addEventListener("click", () => {
    switchMainContent(".sales-bt", "create-order-content");
  });
});

// Show Cutomer  in the create orders container select
function COShowCustomers() {
  const selectorElement = document.getElementsByClassName("sc-select")[0];

  selectorElement.innerHTML = `
    <option value=""> Select Customer</option>
  `;

  selectorElement.innerHTML += customersData.map(
    (c) =>
      `
    <option value="${c.CustomerID}">${c.CustomerName}</option>
    `,
  );
}

function COShowDrink() {
  const selectorElement = document.getElementsByClassName("drnk-select")[0];

  selectorElement.innerHTML = `
    <option value=""> Select Drink</option>
  `;

  selectorElement.innerHTML += DrinkData.map(
    (d) =>
      `
    <option value="${d.id}">${d.name}</option>
    `,
  );
}



COShowDrink(); // Shows the drinks in the create drinks page NOTE: WHEN YOU ADD THE ABILITY FOR THE USER TO ADD DRINKS, ADD THIS FUCNTION IN IT!
COShowCustomers(); // Shows the Customers in the create order page

function getCurrentDate() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const year = now.getFullYear();

  return `${day}-${month}-${year}`;
}

// Function 2: Returns the current local time
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString();
}


//  Order data Array
let OrderData = [ 
  {
    id: "ORD-0000000000001",
    cName: "Blake resort",
    pMethod: "POS",
    date: "30-12-2026",
    time: "11:23:17 AM",
    item: [
      {
        itemID: "001",
        itemName: "Heineken 60cl",
        price: 16000,
        qty: 20,
        tt() {
          return Number(this.price * this.qty);
        },
      },
    ],
  },
];

// current Order, this s the array that contains the customer name, order id and items that we're currently wokring on in teh make sales page, once were through adn click on the confirm btn it pushes the valuse to orderData, and empties the array.
let currentOrder = [];

let OrdersToday = 0;
let OrdersThisWeek = 10;
let OrdersThisMonth = 20;
let OrdersThisYear = 30;

console.log(OrdersToday)
UpdateOrdersCount()

function CreateOrder() {
  let cusSelctor = document.getElementsByClassName("sc-select")[0].value;
  let Pmth = document.getElementsByClassName("pmsl")[0].value;
  let DnkNme = document.getElementsByClassName("drnk-select")[0].value;
  let DnkQty = document.getElementsByClassName("dk-qnty")[0].value;
  let DnkPri = document.getElementsByClassName("drnk-prc")[0].value;

  if (!cusSelctor ||
    !Pmth ||
    !DnkNme ||
    !DnkQty || 
    !DnkPri
  ) {
    alert("Fill all inputs before making an order!")
    return;
  }


  // Getting the selected drink name
  let dnFinder = DrinkData.find((d) => d.id === DnkNme);
  //    The actual drink name
  let dnName = dnFinder.name;

  // Getting the selected Customer  name
  let csFinder = customersData.find((c) => c.CustomerID === cusSelctor);

  //  the actual customer name
  let Csname = csFinder.CustomerName;
  console.log(Csname);

  // Order button
  let ordBtn = document.getElementById("create-order-btn");

  //creating order ID
  let oID = "ORD" + "-" + String(OrderData.length + 1).padStart(13, "0");

  console.log(oID);
  // alert(
  //   `Cutomer name: ${cusSelctor}, Payment Method: ${Pmth}, Drink name: ${DnkNme}, Drink Price: ${DnkPri}, Drink Qty: ${DnkQty}, Extra Item: ${Xtritem}, Amount: ${Xtramnt}`,
  // );

  currentOrder.push({
    id: oID,
    cName: Csname,
    pMethod: Pmth,
    date: getCurrentDate(),
    time: getCurrentTime(),
    item: [
      {
        itemID: "001",
        itemName: dnName,
        price: DnkPri,
        qty: DnkQty,
        tt() {
          return Number(this.price * this.qty);
        },
      },
    ],
  });
  // clear the drinks quantity input
  let Dty = document.getElementsByClassName("dk-qnty")[0];
  Dty.value = " "

  // enable the extra Item inputs
  let exI = document.getElementsByClassName("extra-input")[0];
  let Exa = document.getElementsByClassName("extra-input-prc")[0]
  exI.disabled = false;
  Exa.disabled = false;

  // Customer name Text
  let customerNameText = document.getElementById("CusNameText");
  // Payment Method Text
  let payMthText = document.getElementById("PMText");
  // Order ID text
  let orderIdtext = document.getElementById("CusOrderIDText");

  customerNameText.textContent = Csname;
  payMthText.textContent = Pmth;
  orderIdtext.textContent = oID;

  let btn = document.querySelectorAll(".dBtn");
  btn.forEach((b) => {
    b.disabled = false;
  });
  console.log(currentOrder);
  ordBtn.disabled = true;
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

document
  .getElementsByClassName("drnk-select")[0]
  .addEventListener("click", () => {
    let id = document.getElementsByClassName("drnk-select")[0].value;

    let dnk = DrinkData.find((idd) => idd.id === id);
    if (!dnk) return;
    let prSel = document.getElementsByClassName("drnk-prc")[0];

    prSel.innerHTML = `
    <option>${dnk.firstPrice}</option>
    <option>${dnk.secondPrice}</option>
    <option>${dnk.thridPrice}</option>
    `;
  });

// This function adds drinks to the current order item when I click on the button add that's next to the drinks name, price and quantity.
function addDrinktoCurrentOrder() {
  let DnkNme = document.getElementsByClassName("drnk-select")[0].value;
  let DnkQty = document.getElementsByClassName("dk-qnty")[0].value;
  let DnkPri = document.getElementsByClassName("drnk-prc")[0].value;


  if(!DnkQty){
    alert("input a quantity for the drinks!")
    return;
  }


  // Generate order item Id
  let oItemId = String(currentOrder[0].item.length + 1).padStart(3, "0");

  // Get the item name
  let ddnt = DrinkData.find((d) => d.id === DnkNme);
  let dnm = ddnt.name;

  console.log(oItemId);
  // alert(`Added ${DnkQty} Crates of ${DnkNme} to cart at ${DnkPri} per crate`);

  currentOrder[0].item.push({
    itemID: oItemId,
    itemName: dnm,
    price: DnkPri,
    qty: DnkQty,
    tt() {
      return Number(this.price * this.qty);
    },
  });

  let dty = document.getElementsByClassName("dk-qnty")[0];
  dty.value = " "
  console.log(currentOrder);
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

// This function adds extra items  to the current order item when I click on the button add that's next to the extra name and price.
function addExtratoCurrentOrder() {
  let extraName = document.getElementsByClassName("extra-input")[0].value;
  let ExtraPri = document.getElementsByClassName("extra-input-prc")[0].value;
  if(!extraName || !ExtraPri){
    alert("Input a value")
    return;
  }

  // Generate order item Id
  let oItemId = String(currentOrder[0].item.length + 1).padStart(3, "0");

  currentOrder[0].item.push({
    itemID: oItemId,
    itemName: extraName,
    price: ExtraPri,
    qty: 0,
    tt() {
      return Number(this.price);
    },
  });

  console.log(currentOrder);
   let extri = document.getElementsByClassName("extra-input")[0];
  let xtraty = document.getElementsByClassName("extra-input-prc")[0];
  extri.value = " "
  xtraty.value =" "
  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

function removeItemFromCurrentOrdersList(id) {
  currentOrder[0].item = currentOrder[0].item.filter((o) => {
    return o.itemID !== id;
  });

  showCurrentOrdersList();
  showTotalinCurrentOrders();
}

function showCurrentOrdersList() {
  let recepitCnt = document.getElementById("currentOrderListCnt");
  let items = currentOrder.length > 0 ? currentOrder[0].item : [];

  recepitCnt.innerHTML = items
    .map(
      (co) =>
        `
                                    <div class="coc-r">
                                    <div>
                                        <h4>${co.itemName}</h4>
                                        <span>${co.qty} x ₦ ${co.price}</span>
                                    </div>
                                    <div>
                                        <i class="fa-solid fa-trash" onclick="removeItemFromCurrentOrdersList('${co.itemID}')"></i>
                                        <span style="font-weight: 700; font-size: 16px !important ;">₦ ${co.tt().toLocaleString('en-US')}</span>
                                        <input type="checkbox" class="cb">
                                    </div>
                                </div>
  `,
    )
    .join("");
}

function showTotalinCurrentOrders() {
  let totalText = document.getElementById("ttl-amt");
  let items = currentOrder.length > 0 ? currentOrder[0].item : [];
  let total = items.reduce((sum, p) => {
    return sum + p.tt();
  }, 0);

  let fTotal = total.toLocaleString('en-US')
  totalText.textContent = `₦ ${fTotal}`;
}

function cancelCurrentOrder() {
  currentOrder = [];
  showTotalinCurrentOrders();
  showCurrentOrdersList();
  window.location.reload();
}

function ConfirmCurrentOrder() {
  if (!isLoggedin) {
    alert("Please sign in before confirming an order.");
    return;
  }

  if (currentOrder.length === 0) {
    alert("Create an order before confirming.");
    return;
  }
  
  // Get the newly created order
  const newOrder = currentOrder[0];

  // Check total requested quantities before confirming or changing any data.
  const requestedQuantities = new Map();
  for (const item of newOrder.item) {
    const drink = DrinkData.find((dd) => dd.name === item.itemName);
    if (!drink) continue;

    const quantity = Number(item.qty);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      alert(`Enter a valid quantity for ${item.itemName}.`);
      return;
    }

    const totalRequested = (requestedQuantities.get(drink) || 0) + quantity;
    if (totalRequested > drink.amountAvailable) {
      alert(
        `${item.itemName} quantity in stock is less than the order. There are ${drink.amountAvailable} crates left.`,
      );
      return;
    }
    requestedQuantities.set(drink, totalRequested);
  }

  OrderData.push(currentOrder[0]);
    
  generateReceipt(newOrder.id, "print");

  alert("Sales Made, Thank you!");
  console.log(OrderData);
  OrdersToday ++;
  OrdersThisMonth ++;
  OrdersThisWeek ++;
  OrdersThisYear ++;

  // Order button
  let ordBtn = document.getElementById("create-order-btn");  
  ordBtn.disabled = false;
  //Add btns
  let adBTN = document.querySelectorAll(".dBtn");
  adBTN.forEach(b => {
    b.disabled = true;
  })
  // Drinks and Extra Item Input
  let dnkqty = document.getElementsByClassName("dk-qnty")[0];
  let extri = document.getElementsByClassName("extra-input")[0];
  let xtraty = document.getElementsByClassName("extra-input-prc")[0];
 
  dnkqty.value = " ";
  extri.value = " ";
  xtraty.value = " ";

  //Adding the revenue and order to the Customer
  let cusName = currentOrder[0].cName;
  let CusData = customersData.find(cd => cd.CustomerName === cusName)
  CusData.CutomerRevenue += currentOrder[0].item.reduce((sum, t) => sum + t.tt() ,0)
  CusData.CutomerOrder += 1;
  showCustomers()
  console.log(`Customer revenue: ${CusData.CutomerRevenue} Customer Orders${CusData.CutomerOrder}`)

  // removing the Items from the inventory and updating the inventory
  currentOrder[0].item.forEach(d => {
    Dnme = DrinkData.find(dd => dd.name === d.itemName)
    if(!Dnme) return;
    Dnme.amountAvailable -= d.qty;
  })

  showInventoryItems()
  console.log(DrinkData)

  currentOrder = [];
  ShowOrdersListinOrdersCnt();
  showOrdersListinDashboardCnt()
  showTotalinCurrentOrders();
  showCurrentOrdersList();
  UpdateOrdersCount();
}


// This unction updates the orders count for ordersToday, OrdersThisMonth, and OrdersThisYear;
function UpdateOrdersCount(){
  let OrdersCntTodayText = document.getElementById("ord-cnt-tdd-ord")
  let OrdersCntMonthText = document.getElementById("ord-cnt-mth-ord")
  let OrdersCntYearText = document.getElementById("ord-cnt-yr-ord")
  let DashCntTodayText = document.getElementById("dash-order-ttd-text")

  OrdersCntTodayText.textContent = OrdersToday;
  DashCntTodayText.textContent = OrdersThisWeek;
  OrdersCntMonthText.textContent = OrdersThisMonth;
  OrdersCntYearText.textContent = OrdersThisYear;
}


function  generateReceipt(id, action = null)  {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.display = "flex";
  setTimeout(() => {
    receiptCnt.style.top = 0;
  }, 70);

  let ord = OrderData.find(od => od.id === id)
  let ttlCrates = ord.item.reduce((sum, p) => 
     sum + Number(p.qty), 0)
  let ttlAmt = ord.item.reduce((sum, tl) => {
    return sum + tl.tt()
  }, 0)

  receiptCnt.innerHTML  = 
  `
  <div class="order-receipt"> 
                            <div class="shop-info">
                              <h1>YOUR SHOP NAME</h1>
                              <p>Shop address goes here</p>
                              <p>Phone: 080XXXXXXXX</p>
                            </div>
                            <div>
                                <h3>ORDER ID:</h3>
                                <span class="oid">${ord.id}</span>
                            </div>

                            <div class="cus-info-cnt">
                                <div class="or-left">
                                    <div>
                                        <h3>Customer name:</h3>
                                        <span>${ord.cName}</span>
                                    </div>
                                    <div>
                                        <h3>Crates Total:</h3>
                                        <span>${ttlCrates} Crates<span>
                                    </div>
                                </div>
                            
                                <div class="or-right">
                                    <div>
                                        <h3>Payment method:</h3>
                                        <span>${ord.pMethod}</span>
                                    </div>
                                    <div>
                                        <h3>Order time:</h3>
                                        <span>${ord.date}, ${ord.time}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="recepit-items">
                                <h2>Purchased Drinks</h2>
                                ${ord.item.map(oi => 
                                  `
                                    <li>
                                        <div>
                                        <span>${oi.itemName}</span>
                                        <h3>Qty: ${oi.qty} x ₦${oi.price}</h3>
                                        </div>
                                        <span>₦ ${oi.tt().toLocaleString('en-US')}</span>
                                    </li>    
                                  `
                                ).join("")}
                                                             
                            </div>

                            <div class="receipt-total-area">
                                <h2>Total Amount:</h2>
                                <span>₦ ${ttlAmt.toLocaleString('en-US')}</span>
                            </div>

                            <div class="dp-act-btns">
                                 <button onclick="receiptPDF('print', '${ord.id}')">
                                    <i class="fa-solid fa-print"></i>
                                    <span>Print receipt</span>
                                </button>
                                <button onclick="receiptPDF('download', '${ord.id}')">
                                    <i class="fa-solid fa-download"></i>
                                    <span>Download PDF</span>
                                </button>
                                <button  onclick="closeGeneratedReceipt()">
                                    <i class="fa-solid fa-xmark"></i>
                                    <span>Close</span>
                                </button>
                                
                            </div>
                        </div>
  `

  if (action === "print") {
    receiptPDF("print", id);
}

}

function closeGeneratedReceipt() {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.top = "-100%";
  setTimeout(() => {
    receiptCnt.style.display = "none";
  }, 300);
}

function ShowOrdersListinOrdersCnt(){
  let orderListcnt = document.getElementById("order-list-container")

  orderListcnt.innerHTML = OrderData.map(order => 
    `
            <div class="tl" onclick="generateReceipt('${order.id}')">
                                    <span>${order.id}</span>
                                    <span>${order.cName}</span>
                                    <span>${order.item.reduce((sum, d) => sum + Number(d.qty), 0)}</span>
                                    <span>₦ ${order.item.reduce((sum, c) => sum + c.tt(), 0).toLocaleString('en-US')}</span>
                                    <span><span class="payment-method">${order.pMethod}</span></span>
                                    <span>${order.time}</span>
                                </div>
    `
  ).join("");
}
// added comma to the orderscnt, add it to the runction below, then in the receipt



function showOrdersListinDashboardCnt() {
  let orderListCnt = document.getElementById("odlistdasboard");

  orderListCnt.innerHTML = OrderData.map(order => 
    `
       <div class="tl">
                            <span>${order.id}</span>
                            <span>${order.cName}</span>
                            <span>${order.item.reduce((sum, c) => sum + Number(c.qty), 0)}</span>
                            <span>₦ ${order.item.reduce((sum, t) => sum + t.tt(), 0).toLocaleString('en-US')}</span>
                            <span><span class="payment-method">${order.pMethod}</span></span>
                            <span>${order.time}</span>
                        </div>
    `).join("")
}

ShowOrdersListinOrdersCnt();
showOrdersListinDashboardCnt()





async function receiptPDF(action, id) {
    const receipt = document.querySelector(".order-receipt");

    if (!receipt) {
        console.error("Receipt element not found.");
        return;
    }

    let printWindow = null;

    // Open print tab immediately to avoid popup blocking.
    if (action === "print") {
        printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups in your browser.");
            return;
        }

        printWindow.document.write(`
            <html>
                <head><title>Preparing Receipt</title></head>
                <body>Preparing your receipt...</body>
            </html>
        `);

        printWindow.document.close();
    }

    try {
        if (typeof html2pdf === "undefined") {
            throw new Error("html2pdf.js is not loaded. Check your CDN.");
        }

        // Apply PDF-only styling.
        receipt.classList.add("pdf-mode");

        // Create the PDF worker.
        const worker = html2pdf().set({
            margin: 0,

            html2canvas: {
                scale: 3,
                useCORS: true,
                backgroundColor: "#ffffff"
            },

            image: {
                type: "jpeg",
                quality: 0.98
            },

            jsPDF: {
                unit: "mm",
                orientation: "portrait",
                format: [80, 200]
            },

            pagebreak: {
                mode: []
            }
        }).from(receipt);

        // Capture the complete receipt.
        const canvas = await worker.toCanvas().get("canvas");

        // Calculate the required receipt height.
        const pageWidth = 80;
        const margin = 3;
        const contentWidth = pageWidth - (margin * 2);

        const contentHeight =
            (canvas.height * contentWidth) / canvas.width;

        const pageHeight = contentHeight + (margin * 2);

        // Update PDF dimensions to fit the entire receipt.
        worker.set({
            margin: 0,

            jsPDF: {
                unit: "mm",
                orientation: "portrait",
                format: [pageWidth, pageHeight]
            }
        });

        // Generate the PDF.
        const pdf = await worker.toPdf().get("pdf");

        // Download.
        if (action === "download") {
            pdf.save(`Order-${id}.pdf`);
        }

        // Print.
        else if (action === "print") {
            pdf.autoPrint();

            const pdfBlob = pdf.output("blob");
            const pdfURL = URL.createObjectURL(pdfBlob);

            printWindow.location.href = pdfURL;
        }

    } catch (error) {
        console.error("PDF generation error:", error);

        if (printWindow && !printWindow.closed) {
            printWindow.close();
        }

        alert("Unable to generate receipt. Check the browser console.");

    } finally {
        // Restore original website styling.
        receipt.classList.remove("pdf-mode");
    }
}








// This code is for the checking passowrd. NO CODE SHOULD BE WRITTEN UNDER IT
// Manage account area
// it'll ask for passwords, so that anyone cannot just go there and look at sensitive information, like finance, customers, and orders.
const manageAccountForm = document.getElementById("signInForm");
const manageAccountFormInnerHtml = manageAccountForm.innerHTML;
let isLoggedin = false;
UserData = {
  name: "Emmanuel",
  pasword: "a",
};

console.log(isLoggedin);

manageAccountForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameEntry = document.getElementById("SignInInputName").value.trim();
  const passwordEntry = document.getElementById("SignInInputPassword").value;
  const message = document.getElementById("signInMessage");
  if (nameEntry == UserData.name && passwordEntry == UserData.pasword) {
    message.textContent = `Signed in Successfully as ${nameEntry}`;
    message.style.color = "green";
    manageAccountForm.reset();
    setTimeout(() => {
      manageAccountForm.innerHTML = ``;
      manageAccountForm.innerHTML = `Signed In as ${nameEntry}`;
    }, 500);
    document.getElementById("logOutBtn").style.display = "inline-block";
    isLoggedin = true;
    UsernamendRole();
  } else {
    message.textContent = "Name or Password incorrect, try again!!";
    message.style.color = "red";
    manageAccountForm.reset();
  }

  console.log(isLoggedin);
});

function logOut() {
  isLoggedin = false;
  UsernamendRole();
  manageAccountForm.innerHTML = manageAccountFormInnerHtml;
  document.getElementById("logOutBtn").style.display = "none";
}

const usernametext = document.getElementById("usrnm");
const usernameRole = document.getElementById("usrle");
const purCnt = document.getElementById("purchase-orders-content");
const finCnt = document.getElementById("finance-content");
const Crcnt = document.getElementById("customer-content");
const ctcntInnerHtml = Crcnt.innerHTML;
const purCntInnerHtml = purCnt.innerHTML;
const finCntInnerHtml = finCnt.innerHTML;
function UsernamendRole() {
  if (isLoggedin) {
    usernametext.textContent = UserData.name;
    usernameRole.textContent = "Admin";
    purCnt.innerHTML = purCntInnerHtml;
    finCnt.innerHTML = finCntInnerHtml;
    Crcnt.innerHTML = ctcntInnerHtml;
  } else {
    usernametext.textContent = "Guest";
    usernameRole.textContent = "guest";
    finCnt.innerHTML = `<h2>Login to view this page</h2>`;
    purCnt.innerHTML = `<h2>Login to view this page</h2>`;
    Crcnt.innerHTML = `<h2>Login to view this page</h2>`;
  }
}

UsernamendRole();
