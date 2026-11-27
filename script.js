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
  }

  // currentLink.className = "nav-link-active";
  containerToBeOpened.style.display = "grid";
}

function generateReceipt() {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.display = "flex";
  setTimeout(() => {
    receiptCnt.style.top = 0;
  }, 70);
}

function closeGeneratedReceipt() {
  const receiptCnt = document.getElementById("overlay");
  receiptCnt.style.top = "-100%";
  setTimeout(() => {
    receiptCnt.style.display = "none";
  }, 300);
}

function logCnsle(n) {
  console.log(`Button ${n} clicked!!`);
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
    amountAvailable: 126,
  },
  {
    id: "002",
    name: "Legend",
    costPrice: 13000,
    firstPrice: 14000,
    secondPrice: 14500,
    thridPrice: 13500,
    amountAvailable: 98,
  },
  {
    id: "003",
    name: "Amstel Malta",
    costPrice: 12250,
    firstPrice: 16000,
    secondPrice: 16500,
    thridPrice: 15900,
    amountAvailable: 60,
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
  inventoryItemsCnt.innerHTML += DrinkData.map(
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
    CutomerRevenue: 30000000,
    CutomerOrder: 35,
  },
];

function showCustomers() {
  let customerContainer = document.getElementById("customer-table-cnt");

  customerContainer.innerHTML = customersData
    .map(
      (cus) =>
        `
  <div class="cit-row" >
                                    <div class="cit-row-l">
                                        <span>${cus.CustomerName}</span>
                                        <p>${cus.CustomerPhoneNumber}</p>
                                        <p><i class="fa-solid fa-location-dot"></i> ${cus.CutomerAdress}</p>
                                    </div>
                                    <div class="cit-row-r">
                                        <span>₦ ${cus.CutomerRevenue}</span>
                                        <span>${cus.CutomerOrder} Orders</span>
                                    </div>
                                </div>

  `,
    )
    .join(" ");
}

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
  console.log(customersData);
});

showCustomers();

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
