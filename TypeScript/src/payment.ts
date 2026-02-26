export interface Payment {
  amount: number;
  method: "card" | "upi" | "cash";
}

let pay: Payment = {
  amount: 12000,
  method: "card",
};
console.log(pay.method);
