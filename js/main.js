let fullNameInput = document.getElementById("fullName");
let phoneNumberInput = document.getElementById("phoneNumber");
let emailAddressInput = document.getElementById("emailAddress");
let addressInput = document.getElementById("address");
let groupInput = document.getElementById("group");
let notesInput = document.getElementById("notes");
let phoneError = document.createElement("div");
phoneError.className = "text-danger small mt-1 d-none";
phoneError.innerHTML = "Please enter a valid Egyptian phone number";
phoneNumberInput.insertAdjacentElement("afterend", phoneError);
let emailError = document.createElement("div");
emailError.className = "text-danger small mt-1 d-none";
emailError.innerHTML = "Please enter a valid email address";
emailAddressInput.insertAdjacentElement("afterend", emailError);
let nameError = document.createElement("div");
nameError.className = "text-danger small mt-1 d-none";
nameError.innerHTML = "Name should contain only letters and spaces (2-50 characters)";
fullNameInput.insertAdjacentElement("afterend", nameError);
let productList = [];
if (localStorage.getItem("productList") !== null) {
  productList = JSON.parse(localStorage.getItem("productList"));
}
displayInData();
function addContact() {
  let product = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: document.getElementById("isFavorite").checked,
    emergency: document.getElementById("isEmergency").checked,
  };
  if (product.name.trim() == "" || product.phone.trim() == "") {
    Swal.fire({
      icon: "warning",
      title: "Required Fields",
      text: "Please enter name and phone number",
    });
    return;
  }
  if (!isValidName(product.name)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return;
  }
  if (!/^\d{11}$/.test(product.phone)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Phone",
      text: "Phone number must contain 11 digits",
    });
    return;
  }
  if (product.email != "" && !isValidEmail(product.email)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Email",
      text: "Please enter a valid email",
    });
    return;
  }
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].phone == product.phone) {
      Swal.fire({
        icon: "warning",
        title: "Duplicate Phone",
        text: "This phone number already exists",
      });
      return;
    }
  }
  productList.push(product);
  localStorage.setItem("productList", JSON.stringify(productList));
  displayInData();
  resetToAllInputs();
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  ).hide();
  Swal.fire({
    icon: "success",
    title: "Contact Added!",
    text: "Contact added successfully",
    timer: 1500,
    showConfirmButton: false,
  });
}
function resetToAllInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  document.getElementById("isFavorite").checked = false;
  document.getElementById("isEmergency").checked = false;
  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");
  document.getElementById("addContactModalLabel").innerHTML = "Add New Contact";
  validatePhoneInput();
  validateEmailInput();
  validateNameInput();
}
function displayInData(searchValue) {
  if (searchValue == undefined) {
    searchValue = "";
  }
  searchValue = searchValue.toLowerCase();
  if (productList.length == 0) {
    document.getElementById("rowData").innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="mb-4">
          <i class="fa-solid fa-address-book text-muted" style="font-size: 5rem;"></i>
        </div>
        <h2 class="h4 text-muted mb-3">No contacts found</h2>
        <p class="text-secondary">Click "Add Contact" to get started</p>
      </div>
    `;
    updateNumbers();
    displayFavorites();
    displayEmergency();
    return;
  }
  let addContcacts = "";
  for (let i = 0; i < productList.length; i++) {
    if (
      productList[i].name.toLowerCase().indexOf(searchValue) != -1 ||
      productList[i].phone.indexOf(searchValue) != -1 ||
      productList[i].email.toLowerCase().indexOf(searchValue) != -1
    ) {
      let initials = productList[i].name.split(" ");
      let avatar = initials[0].charAt(0).toUpperCase();
      if (initials.length > 1) {
        avatar += initials[1].charAt(0).toUpperCase();
      }
      addContcacts += `
        <div class="col-md-6">
          <div class="contact-card">
            <div class="contact-header">
              <div class="contact-avatar bg-primary ${productList[i].favorite ? "favorite" : ""} ${productList[i].emergency ? "emergency" : ""}">
                ${avatar}
              </div>
              <div class="contact-info">
                <h4>${productList[i].name}</h4>
              </div>
            </div>
            <div class="contact-details">
              <div class="contact-detail phone">
                <i class="fas fa-phone"></i>
                <span>${productList[i].phone}</span>
              </div>
              <div class="contact-detail email">
                <i class="fas fa-envelope"></i>
                <span>${productList[i].email}</span>
              </div>
              <div class="contact-detail address">
                <i class="fas fa-map-marker-alt"></i>
                <span>${productList[i].address}</span>
              </div>
            </div>
            <div class="contact-tags">
              ${productList[i].group ? `<span class="tag ${productList[i].group}">${productList[i].group}</span>` : ""}
              ${productList[i].favorite ? `<span class="tag favorite"><i class="fas fa-star"></i> Favorite</span>` : ""}
              ${productList[i].emergency ? `<span class="tag emergency"><i class="fas fa-heartbeat"></i> Emergency</span>` : ""}
            </div>
            <div class="contact-actions">
              <a href="tel:${productList[i].phone}" class="contact-action call">
                <i class="fas fa-phone"></i>
              </a>
              <a href="mailto:${productList[i].email}" class="contact-action email">
                <i class="fas fa-envelope"></i>
              </a>
              <button class="contact-action favorite ${productList[i].favorite ? "active" : ""}" onclick="favorite(${i})">
                <i class="${productList[i].favorite ? "fas" : "far"} fa-star"></i>
              </button>
              <button class="contact-action emergency ${productList[i].emergency ? "active" : ""}" onclick="emergency(${i})">
                <i class="${productList[i].emergency ? "fas" : "far"} fa-heart"></i>
              </button>
              <button class="contact-action" onclick="editContact(${i})">
                <i class="fas fa-edit"></i>
              </button>
              <button class="contact-action delete" onclick="deleteContact(${i})">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }
  }
  if (addContcacts == "") {
    addContcacts = `<div class="col-12 text-center py-5">No contacts found</div>`;
  }
  document.getElementById("rowData").innerHTML = addContcacts;
  updateNumbers();
  displayFavorites();
  displayEmergency();
}
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "Do you want to delete " + productList[index].name + "?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      productList.splice(index, 1);
      localStorage.setItem("productList", JSON.stringify(productList));
      displayInData();
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact deleted successfully",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}
function updateNumbers() {
  let favoriteCount = 0;
  let emergencyCount = 0;
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].favorite == true) {
      favoriteCount++;
    }
    if (productList[i].emergency == true) {
      emergencyCount++;
    }
  }
  document.getElementById("totalContacts").innerHTML = productList.length;
  document.getElementById("contactsCount").innerHTML = productList.length;
  document.getElementById("favoritesCount").innerHTML = favoriteCount;
  document.getElementById("emergencyCount").innerHTML = emergencyCount;
}
function editContact(index) {
  fullNameInput.value = productList[index].name;
  validateNameInput();
  phoneNumberInput.value = productList[index].phone;
  validatePhoneInput();
  emailAddressInput.value = productList[index].email;
  validateEmailInput();
  addressInput.value = productList[index].address;
  groupInput.value = productList[index].group;
  notesInput.value = productList[index].notes;
  document.getElementById("isFavorite").checked = productList[index].favorite;
  document.getElementById("isEmergency").checked = productList[index].emergency;
  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");

  document.getElementById("addContactModalLabel").innerHTML = "Edit Contact";
  document
    .getElementById("updateContactBtn")
    .setAttribute("onclick", "updateContact(" + index + ")");
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  ).show();
}
function updateContact(index) {
  let product = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: document.getElementById("isFavorite").checked,
    emergency: document.getElementById("isEmergency").checked,
  };
  if (product.name.trim() == "" || product.phone.trim() == "") {
    Swal.fire({
      icon: "warning",
      title: "Required Fields",
      text: "Please enter name and phone number",
    });
    return;
  }
  if (!isValidName(product.name)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return;
  }
  if (!/^\d{11}$/.test(product.phone)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Phone",
      text: "Phone number must contain 11 digits",
    });
    return;
  }
  if (product.email != "" && !isValidEmail(product.email)) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Email",
      text: "Please enter a valid email",
    });
    return;
  }
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].phone == product.phone && i != index) {
      Swal.fire({
        icon: "warning",
        title: "Duplicate Phone",
        text: "This phone number already exists",
      });
      return;
    }
  }
  productList[index] = product;
  localStorage.setItem("productList", JSON.stringify(productList));
  displayInData();
  resetToAllInputs();
  bootstrap.Modal.getOrCreateInstance(
    document.getElementById("addContactModal"),
  ).hide();
  Swal.fire({
    icon: "success",
    title: "Contact Updated!",
    text: "Contact updated successfully",
    timer: 1500,
    showConfirmButton: false,
  });
}
function favorite(index) {
  productList[index].favorite = !productList[index].favorite;
  localStorage.setItem("productList", JSON.stringify(productList));
  displayInData();
}
function emergency(index) {
  productList[index].emergency = !productList[index].emergency;
  localStorage.setItem("productList", JSON.stringify(productList));
  displayInData();
}
function displayFavorites() {
  let addContcacts = "";
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].favorite) {
      addContcacts += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar">${productList[i].name.charAt(0).toUpperCase()}</div>
          <div class="sidebar-contact-info">
            <h5>${productList[i].name}</h5>
            <p>${productList[i].phone}</p>
          </div>
          <a href="tel:${productList[i].phone}" class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }
  if (addContcacts == "") {
    addContcacts = `<div class="empty-state">No favorites yet</div>`;
  }
  document.getElementById("favoritesList").innerHTML = addContcacts;
}
function displayEmergency() {
  let addContcacts = "";
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].emergency == true) {
      addContcacts += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar">${productList[i].name.charAt(0).toUpperCase()}</div>
          <div class="sidebar-contact-info">
            <h5>${productList[i].name}</h5>
            <p>${productList[i].phone}</p>
          </div>
          <a href="tel:${productList[i].phone}" class="sidebar-call-btn emergency-call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }
  if (addContcacts == "") {
    addContcacts = `<div class="empty-state">No emergency contacts</div>`;
  }
  document.getElementById("emergencyList").innerHTML = addContcacts;
}
function openAddContact() {
  resetToAllInputs();
  document.getElementById("addContactModalLabel").innerHTML = "Add New Contact";
}
function validatePhoneInput() {
  let value = phoneNumberInput.value;
  let isWrong = value !== "" && !/^\d{11}$/.test(value);
  phoneNumberInput.classList.toggle("is-invalid", isWrong);
  phoneError.classList.toggle("d-none", !isWrong);
}
phoneNumberInput.addEventListener("input", validatePhoneInput);
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validateEmailInput() {
  let value = emailAddressInput.value;
  let isWrong = value !== "" && !isValidEmail(value);
  emailAddressInput.classList.toggle("is-invalid", isWrong);
  emailError.classList.toggle("d-none", !isWrong);
}
emailAddressInput.addEventListener("input", validateEmailInput);
document.getElementById("searchInput").addEventListener("input", function () {
  displayInData(this.value);
});
document
  .getElementById("addContactBtn")
  .addEventListener("click", openAddContact);
document.getElementById("saveContactBtn").addEventListener("click", addContact);
function isValidName(name) {

  return /^[\p{L}\p{M} ]{2,50}$/u.test(name.trim());
}
function validateNameInput() {
  let value = fullNameInput.value;
  let isWrong = value !== "" && !isValidName(value);
  fullNameInput.classList.toggle("is-invalid", isWrong);
  nameError.classList.toggle("d-none", !isWrong);
}
fullNameInput.addEventListener("input", validateNameInput);