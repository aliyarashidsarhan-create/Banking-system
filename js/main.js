
let form = document.querySelector("#bankform");
let fullNameInput = document.querySelector("#fullname");
let nationalIdInput = document.querySelector("#nationalId");
let ageInput = document.querySelector("#Age");
let depositInput = document.querySelector("#deposit");
let typeButtons = document.querySelectorAll(".accType");

let selectedType = "";
let account = null;

//Normal function
function generateAccountNumber() {
  return Math.floor(100000 + Math.random() * 900000);
}

//Function as variable 
let getRate = function (type) {
  if (type === "saving") return 0.10;
  if (type === "current") return 0.05;
  if (type === "business") return 0.15;
  return 0;
};

//Choose account type
for (let i = 0; i < typeButtons.length; i++) {
  typeButtons[i].addEventListener("click", function () {
    selectedType = this.dataset.type; 
    alert("Selected: " + selectedType);
  });
}

//Helpers
function addTransaction(kind, amount) {
  account.transactionHistory.push({
    type: kind,
    amount: amount,
    date: new Date(),
  });
}

function askAmount(message) {
  let value = prompt(message);
  if (value === null) return null;

  let num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    alert("Invalid amount. Try again.");
    return null;
  }
  return num;
}

// Menu loop
function startMenu() {
  let running = true;

while (running) {
  let choice = prompt(
    "Menu:\n" +
    "1- Deposit\n" +
    "2- Withdraw\n" +
    "3- Balance\n" +
    "4- History\n" +
    "5- Interest\n" +
    "6- Close Account\n" +
    "7- Exit"
  );

  if (choice === null || choice === "7") {
    running = false;
  }

  else if (choice === "1") {
    if (account.status === "closed") {
      alert("Account closed. No deposits allowed.");
    } else {
      let dep = askAmount("Enter deposit amount:");
      if (dep !== null) {
        account.balance += dep;
        addTransaction("deposit", dep);
        alert("Done. Balance = " + account.balance);
      }
    }
  }

  else if (choice === "2") {
    if (account.status === "closed") {
      alert("Account closed. No withdrawals allowed.");
    } else {
      let w = askAmount("Enter withdraw amount:");
      if (w !== null) {
        if (w > account.balance) {
          alert("Not enough balance!");
        } else {
          account.balance -= w;
          addTransaction("withdraw", w);
          alert("Done. Balance = " + account.balance);
        }
      }
    }
  }

  else if (choice === "3") {
    alert("Balance = " + account.balance);
  }

  else if (choice === "4") {
    console.log("Transaction History:", account.transactionHistory);
    alert("Printed in console.");
  }

  else if (choice === "5") {
    let rate = getRate(account.type);
    let interest = account.balance * rate;
    alert("Yearly interest = " + interest.toFixed(2));
  }

  else if (choice === "6") {
    let ok = confirm("Close account?");
    if (ok) {
      account.status = "closed";
      alert("Account closed.");
    }
  }

  else {
    alert("Choose 1-7");
  }
}

  // Final structured summary
  console.log("FINAL SUMMARY:", {
    accountNumber: account.accountNumber,
    fullName: account.fullName,
    nationalId: account.nationalId,
    age: account.age,
    type: account.type,
    balance: account.balance,
    status: account.status,
    transactionHistory: account.transactionHistory,
  });

  alert("Exit. Summary printed in console.");
}

//Create account from form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // window.location if cancel at beginning
  let start = confirm("Start creating account?");
  if (!start) {
    alert("Cancelled. Redirecting...");
     window.location = "about:blank";
    return;
  }

  let fullName = fullNameInput.value;      
  let nationalId = nationalIdInput.value;  
  let age = Number(ageInput.value);
  let deposit = Number(depositInput.value);

  if (fullName === "" || nationalId === "" || age <= 0) {
    alert("enter Fill name, national id, and age correctly.");
    return;
  }

  if (!selectedType) {
    alert("Select account type first.");
    return;
  }

  if (!Number.isFinite(deposit) || deposit < 0) {
    alert("Initial deposit must be 0 or more.");
    return;
  }

  if (age < 18) {
    alert("Cannot create account. Must be 18+.");
    return;
  }

  let cont = confirm("Continue?");
  if (!cont) {
    window.location = "about:blank";
    return;
  }

  account = {
    accountNumber: generateAccountNumber(),
    fullName: fullName,
    nationalId: nationalId,
    age: age,
    type: selectedType,
    balance: deposit,
    transactionHistory: [],
    status: "active",
  };


  // setTimeout 
  setTimeout(function () {
    alert("Account Created! Number: " + account.accountNumber);
    startMenu();
  }, 500);
});