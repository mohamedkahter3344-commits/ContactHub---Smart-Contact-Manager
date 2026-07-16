// Decleration Variable Inputes

var modalAddContact = document.getElementById("addContactModal");
var closeAddContact = document.getElementById("closeAddContact");
var backdrop = document.getElementById("backdrop");
var userName = document.getElementById("userName");
var userPhone = document.getElementById("userPhone");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userGroup = document.getElementById("userGroup");
var userNotes = document.getElementById("userNotes");
var favSelect = document.getElementById("favSelect");
var emerSelect = document.getElementById("emerSelect");
var rowData = document.getElementById("rowData");
var noFoundContact = document.getElementById("noFoundContact");
var totalContact = document.getElementById("totalContact");
var btnSave = document.getElementById("btnSave");
var btnUpdate = document.getElementById("btnUpdate");
var rowFav = document.getElementById("rowFav");
var rowEmer = document.getElementById("rowEmer");
var searchUser = document.getElementById("searchUser");

// Add Form

function addContact() {
  modalAddContact.style.display = "flex";
  backdrop.style.display = "block";
  clearDataForm();
}

// Close Form

function closeContact() {
  modalAddContact.style.display = "none";
  backdrop.style.display = "none";
}

var listTotalContact = [];

if (localStorage.getItem("contact") !== null) {
  listTotalContact = JSON.parse(localStorage.getItem("contact"));
  displayContact(listTotalContact);
}

// Save Form

function saveContact() {
  if (
    validInputs(userName) &&
    validInputs(userPhone) &&
    validInputs(userEmail) &&
    validInputs(userNotes) &&
    validInputs(userGroup) &&
    validInputs(userAddress)
  ) {

    // Duplicate Phone Condition
    var isExist = false;

    for (var i = 0; i < listTotalContact.length; i++) {
      if (listTotalContact[i].userPhoneInput === userPhone.value) {
        var contactName = listTotalContact[i].userNameInput;
        isExist = true;
        break;
      }
    }

    if (isExist) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `This phone number already exists ${contactName}`,
      });
      return;
    }
    var contacts = {
      userNameInput: userName.value,
      userPhoneInput: userPhone.value,
      userEmailInput: userEmail.value,
      userAddressInput: userAddress.value,
      userGroupInput: userGroup.value,
      userNotesInput: userNotes.value,
      favSelect: favSelect.checked,
      emerSelect: emerSelect.checked,
    };

    var found = false;

    for (var i = 0; i < listFav.length; i++) {
      if (listFav[i].userPhoneInput == contacts.userPhoneInput) {
        found = true;
        break;
      }
    }

    if (!found && contacts.favSelect) {
      listFav.push(contacts);
    }

    var isEmer = false;

    for (var i = 0; i < listEmer.length; i++) {
      if (listEmer[i].userPhoneInput == contacts.userPhoneInput) {
        isEmer = true;
        break;
      }
    }

    if (!isEmer && contacts.emerSelect) {
      listEmer.push(contacts);
    }

    listTotalContact.push(contacts);
    localStorage.setItem("contact", JSON.stringify(listTotalContact));
    localStorage.setItem("favContact", JSON.stringify(listFav));
    localStorage.setItem("emerContact", JSON.stringify(listEmer));

    displayContact(listTotalContact);
    displayFav();
    displayEmer();

    clearDataForm();
    closeContact();
  }
}

// Retreive Contact

function displayContact(contactList) {
  var box = "";
  for (var i = 0; i < contactList.length; i++) {
    box += `
     <div class="col-lg-6">
                  <div class="person-box p-3 rounded-3 shadow">
                    <div class="person-info d-flex align-items-center gap-3">
                      <div class="image">
                        <img src="./Images/avatar-4 (1).jpg" width="100" class="img-fluid rounded-circle" alt="" />
                      </div>
                      <div class="title-person">
                        <h3>${contactList[i].userNameInput}</h3>
                        <div class="icon-tel d-flex align-items-center gap-2">
                          <span class = "d-flex justify-content-center align-items-center rounded-3"><i class="fa-solid fa-phone"></i></span>
                          <p class = "my-1">${contactList[i].userPhoneInput}</p>
                        </div>
                      </div>
                    </div>
                    <div class="email-person d-flex align-items-center gap-2">
                      <span class = "d-flex justify-content-center align-items-center rounded-3"><i class="fa-solid fa-envelope"></i></span>
                      <p class="my-1">${contactList[i].userEmailInput}</p>
                    </div>
                    <div class="address-person d-flex align-items-center gap-3 py-2">
                      <span class = "d-flex justify-content-center align-items-center rounded-3"><i class="fa-solid fa-location-dot"></i></span>
                      <p class="my-1">${contactList[i].userAddressInput}</p>
                    </div>
                    <div class="group">
                      <span class = "p-2 rounded-3">${contactList[i].userGroupInput} </span>
                    </div>
                    <div class="contact-icons mt-3 d-flex justify-content-between align-items-center py-3">
                      <div class="left-icons">
                        <button class="tel btn">
                          <a class = "d-flex justify-content-center align-items-center" href="tel:${contactList[i].userPhoneInput}">
                            <i class="fa-solid fa-phone"></i>
                          </a>
                        </button>
                        <button class="btn email">
                          <a class = "d-flex justify-content-center align-items-center" href="mailto:${contactList[i].userEmailInput}">
                            <i class="fa-solid fa-envelope"></i>
                          </a>
                        </button>
                      </div>
                      <div class="right-icons d-flex">
                        <button class="btn fav d-block ${contactList[i].favSelect ? "text-warning" : ""}" onclick = "favSelected(${i})">
                          <i class="fa-solid fa-star"></i>
                        </button>
                        <button class="btn emer d-block ${contactList[i].emerSelect ? "text-danger" : ""}" onclick = "emerSelected(${i})">
                          <i class="fa-solid fa-heart"></i>
                        </button>
                        <button class="btn edit" onclick = "updateContact(${i})">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="btn delet" onclick = "deleteItemContact(${i})">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
    `;
  }
  totalContact.innerHTML = contactList.length;
  document.getElementById("manageContact").innerHTML =
    `Manage and organize your ${contactList.length} contacts`;
  rowData.innerHTML = box;
  if (contactList.length > 0) {
    noFoundContact.classList.replace("d-block", "d-none");
  } else {
    noFoundContact.classList.replace("d-none", "d-block");
  }
}

// Clear Inputs Form

function clearDataForm() {
  userName.value = "";
  userPhone.value = "";
  userEmail.value = "";
  userAddress.value = "";
  userGroup.value = "";
  userNotes.value = "";
  favSelect.checked = false;
  emerSelect.checked = false;

  var inputs = [
    userName,
    userPhone,
    userEmail,
    userAddress,
    userGroup,
    userNotes,
  ];

  for (var i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove("is-valid");
    inputs[i].classList.remove("is-invalid");

    inputs[i].nextElementSibling.classList.remove("d-block");
    inputs[i].nextElementSibling.classList.add("d-none");
  }

  btnUpdate.style.display = "none";
  btnSave.style.display = "block";
}

// Pattern Regex

var regxObj = {
  userName: /^[A-Za-z\s]{2,50}$/,
  userPhone: /^(\+20)?0(10|11|12|15)\d{8}$/,
  userEmail: /^\w{2,}@[a-zA-Z]{2,}\.com$/,
  userNotes: /^[\w\s]{1,}$/,
  userGroup: /^(Family|Friends|Work|School|Other)$/,
  userAddress: /^[\w\s]{1,}$/,
};

var global;

// Valid Inputs

function validInputs(input) {
  global = input;
  var isValid = regxObj[global.id].test(global.value);

  global.classList.toggle("is-valid", isValid);
  global.classList.toggle("is-invalid", !isValid);

  global.nextElementSibling.classList.toggle("d-block", !isValid);
  global.nextElementSibling.classList.toggle("d-none", isValid);

  return isValid;
}

// Delete Item

function deleteItemContact(item) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${listTotalContact[item].userNameInput}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      var phone = listTotalContact[item].userPhoneInput;
      listTotalContact.splice(item, 1);
      for (var i = 0; i < listFav.length; i++) {
        if (listFav[i].userPhoneInput === phone) {
          listFav.splice(i, 1);
          break;
        }
      }

      for (var j = 0; j < listEmer.length; j++) {
        if (listEmer[j].userPhoneInput === phone) {
          listEmer.splice(j, 1);
          break;
        }
      }

      localStorage.setItem("favContact", JSON.stringify(listFav));
      localStorage.setItem("emerContact", JSON.stringify(listEmer));
      displayFav();
      displayEmer();
      localStorage.setItem("contact", JSON.stringify(listTotalContact));
      displayContact(listTotalContact);
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
      });
    }
  });
}

var index;

// Update Form

function updateContact(item) {
  index = item;
  addContact();
  userName.value = listTotalContact[item].userNameInput;
  userPhone.value = listTotalContact[item].userPhoneInput;
  userEmail.value = listTotalContact[item].userEmailInput;
  userAddress.value = listTotalContact[item].userAddressInput;
  userGroup.value = listTotalContact[item].userGroupInput;
  userNotes.value = listTotalContact[item].userNotesInput;
  favSelect.checked = listTotalContact[item].favSelect;
  emerSelect.checked = listTotalContact[item].emerSelect;

  btnSave.style.display = "none";
  btnUpdate.style.display = "block";
}

// Result Update Form

function resultUpdateContact() {
  closeContact();

  var oldPhone = listTotalContact[index].userPhoneInput;
  var newPhone = userPhone.value;

  if (favSelect.checked) {
    var found = false;

    for (var i = 0; i < listFav.length; i++) {
      if (listFav[i].userPhoneInput === oldPhone) {
        listFav[i] = listTotalContact[index];
        found = true;
        break;
      }
    }

    if (!found) {
      listFav.push(listTotalContact[index]);
    }
  } else {
    for (var i = 0; i < listFav.length; i++) {
      if (listFav[i].userPhoneInput === oldPhone) {
        listFav.splice(i, 1);
        break;
      }
    }
  }

  // --------

  if (emerSelect.checked) {
    var isEmer = false;

    for (var k = 0; k < listEmer.length; k++) {
      if (listEmer[k].userPhoneInput === oldPhone) {
        listEmer[k] = listTotalContact[index];
        isEmer = true;
        break;
      }
    }

    if (!isEmer) {
      listEmer.push(listTotalContact[index]);
    }
  } else {
    for (var i = 0; i < listEmer.length; i++) {
      if (listEmer[i].userPhoneInput === oldPhone) {
        listEmer.splice(i, 1);
        break;
      }
    }
  }

  listTotalContact[index].userNameInput = userName.value;
  listTotalContact[index].userPhoneInput = userPhone.value;
  listTotalContact[index].userEmailInput = userEmail.value;
  listTotalContact[index].userAddressInput = userAddress.value;
  listTotalContact[index].userGroupInput = userGroup.value;
  listTotalContact[index].userNotesInput = userNotes.value;
  listTotalContact[index].favSelect = favSelect.checked;
  listTotalContact[index].emerSelect = emerSelect.checked;

  localStorage.setItem("contact", JSON.stringify(listTotalContact));
  localStorage.setItem("favContact", JSON.stringify(listFav));
  localStorage.setItem("emerContact", JSON.stringify(listEmer));
  displayContact(listTotalContact);
  displayFav();
  displayEmer();

  btnSave.style.display = "block";
  btnUpdate.style.display = "none";

  Swal.fire({
    title: "Updated!",
    text: "Contact has been updated successfully",
    icon: "success",
    draggable: true,
  });
}

var listFav = [];

if (localStorage.getItem("favContact") !== null) {
  listFav = JSON.parse(localStorage.getItem("favContact"));
  displayFav();
}

// Fav Select Click

function favSelected(index) {
  var isFav = false;

  for (var i = 0; i < listFav.length; i++) {
    if (listFav[i].userPhoneInput === listTotalContact[index].userPhoneInput) {
      isFav = true;
      document.getElementById("txtFav").style.display = "block";
      break;
    }
  }

  if (!isFav) {
    listFav.push(listTotalContact[index]);
    listTotalContact[index].favSelect = true;
    document.getElementById("txtFav").style.display = "none";
  } else {
    for (var i = 0; i < listFav.length; i++) {
      if (
        listFav[i].userPhoneInput === listTotalContact[index].userPhoneInput
      ) {
        listFav.splice(i, 1);
        listTotalContact[index].favSelect = false;
        break;
      }
    }
  }

  localStorage.setItem("favContact", JSON.stringify(listFav));
  localStorage.setItem("contact", JSON.stringify(listTotalContact));
  displayContact(listTotalContact);
  displayFav();
}

// Retrieve in Fav

function displayFav() {
  var boxFav = "";

  for (var j = 0; j < listFav.length; j++) {
    boxFav += `
     <div class="col-12">
                    <div
                      class="fav-item d-flex align-items-center justify-content-between p-2 rounded-3"
                    >
                      <div class="right-fav d-flex align-items-center gap-2">
                        <div class="image">
                          <img
                            src="./Images/avatar-4 (1).jpg"
                            width="50"
                            class="img-fluid rounded-3"
                            alt=""
                          />
                        </div>
                        <div class="title-fav">
                          <h3 class="my-1">${listFav[j].userNameInput}</h3>
                          <p class="my-1">${listFav[j].userPhoneInput}</p>
                        </div>
                      </div>
                      <a href = "tel:${listFav[j].userPhoneInput}" class="tel-fav d-flex justify-content-center align-items-center rounded-3">
                        <i class="fa-solid fa-phone"></i>
                      </a>
                    </div>
                  </div>
    `;
  }
  document.getElementById("totalFavContact").innerHTML = j;

  rowFav.innerHTML = boxFav;

  if (listFav.length == 0) {
    document.getElementById("txtFav").style.display = "block";
  } else {
    document.getElementById("txtFav").style.display = "none";
  }
}

// Search by name,phone,Email

function searchUserContact() {
  var searchedContact = [];
  var term = searchUser.value.trim().toLowerCase();

  for (var i = 0; i < listTotalContact.length; i++) {
    if (
      listTotalContact[i].userNameInput.trim().toLowerCase().includes(term) ||
      listTotalContact[i].userPhoneInput.includes(term) ||
      listTotalContact[i].userEmailInput.trim().toLowerCase().includes(term)
    ) {
      searchedContact.push(listTotalContact[i]);
    }
  }

  displayContact(searchedContact);
}

listEmer = [];

if (localStorage.getItem("emerContact") !== null) {
  listEmer = JSON.parse(localStorage.getItem("emerContact"));
  displayEmer();
}

// Fav Emer Click

function emerSelected(index) {
  var isEmer = false;

  for (var i = 0; i < listEmer.length; i++) {
    if (listEmer[i].userPhoneInput === listTotalContact[index].userPhoneInput) {
      isEmer = true;
      document.getElementById("txtEmer").style.display = "block";
      break;
    }
  }

  if (!isEmer) {
    listEmer.push(listTotalContact[index]);
    listTotalContact[index].emerSelect = true;
    document.getElementById("txtEmer").style.display = "none";
  } else {
    for (var i = 0; i < listEmer.length; i++) {
      if (
        listEmer[i].userPhoneInput === listTotalContact[index].userPhoneInput
      ) {
        listEmer.splice(i, 1);
        listTotalContact[index].emerSelect = false;
        break;
      }
    }
  }

  localStorage.setItem("emerContact", JSON.stringify(listEmer));
  localStorage.setItem("contact", JSON.stringify(listTotalContact));
  displayContact(listTotalContact);
  displayEmer();
}

// Retrieve in Emer

function displayEmer() {
  var boxEmer = "";

  for (var j = 0; j < listEmer.length; j++) {
    boxEmer += `
     <div class="col-12">
                    <div
                      class="emer-item d-flex align-items-center justify-content-between p-2 rounded-3"
                    >
                      <div class="right-emer d-flex align-items-center gap-2">
                        <div class="image">
                          <img
                            src="./Images/avatar-4 (1).jpg"
                            width="50"
                            class="img-fluid rounded-3"
                            alt=""
                          />
                        </div>
                        <div class="title-emer">
                          <h3 class="my-1">${listEmer[j].userNameInput}</h3>
                          <p class="my-1">${listEmer[j].userPhoneInput}</p>
                        </div>
                      </div>
                      <a href = "tel:${listEmer[j].userPhoneInput}" class="tel-emer d-flex justify-content-center align-items-center rounded-3">
                        <i class="fa-solid fa-phone"></i>
                      </a>
                    </div>
                  </div>
    `;
  }
  document.getElementById("totalEmerContact").innerHTML = j;

  rowEmer.innerHTML = boxEmer;

  if (listEmer.length == 0) {
    document.getElementById("txtEmer").style.display = "block";
  } else {
    document.getElementById("txtEmer").style.display = "none";
  }
}
