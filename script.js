// ⭐ Mini Project - Employee Salary Management System

// 1. Display Employee Details
let employee = {
    name: "Naveen",
    department: "Developer",
    salary: 30000
};

console.log("===== Employee Details =====");
console.log("Employee Name : " + employee.name);
console.log("Department    : " + employee.department);
console.log("Salary        : " + employee.salary);


// 2 & 3. Calculate Salary + Bonus and Return Final Salary
function calculateSalary(salary, bonus) {
    return salary + bonus;
}

let bonus = 5000;
let finalSalary = calculateSalary(employee.salary, bonus);

console.log("\nBonus         : " + bonus);
console.log("Final Salary  : " + finalSalary);


// 4. Arrow Function - Welcome Message
const welcome = () => {
    console.log("\nWelcome Employee");
};

welcome();


// 5. Anonymous Function - Department
let showDepartment = function () {
    console.log("Department : " + employee.department);
};

showDepartment();


// 6. Higher Order Function - Login
function dashboard() {
    console.log("Dashboard Loaded");
}

function login(callback) {
    console.log("\nLogin Successful");
    callback();
}

login(dashboard);


// 7. Callback Function - Employee Dashboard
function employeeDashboard() {
    console.log("Employee Dashboard Opened");
}

function loadDashboard(callback) {
    console.log("Loading Dashboard...");
    callback();
}

loadDashboard(employeeDashboard);


// 8. Generator Function - Monthly Bonus Coupons
function* bonusCoupon() {
    yield "10% Bonus Coupon";
    yield "20% Bonus Coupon";
    yield "30% Bonus Coupon";
}

let coupon = bonusCoupon();

console.log("\nMonthly Bonus Coupons");
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);


// 9. Currying - Tax Calculation
function taxCalculation(tax) {
    return function (salary) {
        return salary - (salary * tax / 100);
    };
}

let netSalary = taxCalculation(10)(finalSalary);

console.log("\nNet Salary After Tax : " + netSalary);


// 10. Final Employee Report
console.log("\n===== Employee Report =====");
console.log("Employee Name : " + employee.name);
console.log("Department    : " + employee.department);
console.log("Basic Salary  : " + employee.salary);
console.log("Bonus         : " + bonus);
console.log("Final Salary  : " + finalSalary);
console.log("Tax           : 10%");
console.log("Net Salary    : " + netSalary);
console.log("===========================");