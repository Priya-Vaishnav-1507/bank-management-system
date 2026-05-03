// Login
function login() {
    if (user.value === "admin" && pass.value === "123") {
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong username or password!");
    }
}

// Deposit
function deposit() {
    let amt = Number(depAmount.value);
    if (amt > 0) {
        saveHistory("Deposited ₹" + amt);
        alert("Amount Deposited Successfully!");
    }
}

// Withdraw
function withdraw() {
    let amt = Number(withAmount.value);
    if (amt > 0) {
        saveHistory("Withdrawn ₹" + amt);
        alert("Withdrawal Successful!");
    }
}

// Transfer
function transfer() {
    let acc = toAccount.value;
    let amt = Number(transferAmount.value);

    if (acc.length > 0 && amt > 0) {
        saveHistory("Transferred ₹" + amt + " to A/C " + acc);
        alert("Transfer Successful!");
    }
}

// Loan
function applyLoan() {
    let type = loanType.value;
    let amt = loanAmount.value;

    saveHistory(type + " Loan Applied: ₹" + amt);
    alert("Loan Application Submitted!");
}

// Save Transactions
function saveHistory(text) {
    let old = localStorage.getItem("history") || "";
    localStorage.setItem("history", old + text + "<br>");
    loadHistory();
}

// Load History
function loadHistory() {
    if (document.getElementById("historyList")) {
        historyList.innerHTML = localStorage.getItem("history") || "No transactions yet.";
    }
}

loadHistory();
