export class Bank_Account {
    constructor(name, amount, pin) {
        this.name = name;
        this.amount = amount;
        this.pin = pin;
    }
    deposite(balance) {
        this.amount += balance;
        return `Deposited: ${balance}`;
    }
    withdraw(balance, enteredpin) {
        if (enteredpin != this.pin) {
            return "Invalid pin";
        }
        else if (balance > this.amount) {
            return "Insufficient balance";
        }
        else {
            this.amount -= balance;
            return `Withdraw: ${balance}`;
        }
    }
    getBalance(enteredpin) {
        if (enteredpin == this.pin) {
            return this.amount;
        }
        else {
            return "Invalid pin";
        }
    }
}
export class savingAccounts extends Bank_Account {
    addInterest(rate) {
        const interest = this.amount * rate;
        this.amount += interest;
        console.log(`Interest added: ${interest}`);
    }
}
let account = new savingAccounts("Yash", 120000, 850);
console.log(account.getBalance(852));
