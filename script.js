// ============================================
// EMPLOYEE MANAGEMENT SYSTEM
// ============================================
 
// ARRAY + OBJECTS

let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 45000,
        experience: 2,
        skills: ["HTML", "CSS", "JavaScript"]
    },
 
    {
        id: 102,
        name: "Priya",
        department: "HR",
        salary: 38000,
        experience: 3,
        skills: ["Recruitment", "Communication"]
    },
 
    {
        id: 103,
        name: "Rahul",
        department: "Finance",
        salary: 65000,
        experience: 5,
        skills: ["Excel", "Accounting"]
    },
 
    {
        id: 104,
        name: "Sneha",
        department: "IT",
        salary: 75000,
        experience: 4,
        skills: ["Java", "Python", "SQL"]
    },
 
    {
        id: 105,
        name: "Kiran",
        department: "Marketing",
        salary: 28000,
        experience: 1,
        skills: ["SEO", "Marketing"]
    },
 
    {
        id: 106,
        name: "Anjali",
        department: "IT",
        salary: 55000,
        experience: 2,
        skills: ["JavaScript", "React", "Node.js"]
    },
 
    {
        id: 107,
        name: "Vikram",
        department: "Sales",
        salary: 42000,
        experience: 3,
        skills: ["Sales", "Communication"]
    },
 
    {
        id: 108,
        name: "Ravi",
        department: "Management",
        salary: 120000,
        experience: 8,
        skills: ["Leadership", "Management"]
    }
];
 
 
// ============================================
// DISPLAY ONE EMPLOYEE
// ============================================
 
function displayEmployee(employee) {
 
    console.log("----------------------------------------");
    console.log("ID         :", employee.id);
    console.log("Name       :", employee.name);
    console.log("Department :", employee.department);
    console.log("Salary     : ₹" + employee.salary);
    console.log("Experience :", employee.experience + " years");
    console.log("Skills     :", employee.skills.join(", "));
    console.log("----------------------------------------");
}
 
 
// ============================================
// 1. DISPLAY ALL EMPLOYEES
// Uses forEach()
// ============================================
 
function displayEmployees() {
 
    console.log("\n===== ALL EMPLOYEES =====");
 
    employees.forEach(function(employee) {
 
        displayEmployee(employee);
 
    });
}
 
 
// ============================================
// 2. ADD EMPLOYEE
// Uses push()
// ============================================
 
function addEmployee() {
 
    console.log("\n===== ADD EMPLOYEE =====");
 
    let id = Number(prompt("Enter Employee ID:"));
    let name = prompt("Enter Employee Name:");
    let department = prompt("Enter Department:");
    let salary = Number(prompt("Enter Salary:"));
    let experience = Number(prompt("Enter Experience:"));
 
    let skillsInput = prompt(
        "Enter skills separated by comma:"
    );
 
    let skills = skillsInput.split(",");
 
    let employee = {
 
        id: id,
        name: name,
        department: department,
        salary: salary,
        experience: experience,
        skills: skills
 
    };
 
    employees.push(employee);
 
    console.log("\nEmployee added successfully!");
 
    displayEmployee(employee);
}
 
 
// ============================================
// 3. SEARCH EMPLOYEE
// Uses find()
// ============================================
 
function searchEmployee() {
 
    console.log("\n===== SEARCH EMPLOYEE =====");
 
    let id = Number(prompt("Enter Employee ID:"));
 
    let employee = employees.find(function(employee) {
 
        return employee.id === id;
 
    });
 
    if (employee) {
 
        console.log("\nEmployee Found!");
 
        displayEmployee(employee);
 
    } else {
 
        console.log("Employee not found.");
 
    }
}
 
 
// ============================================
// 4. FILTER HIGH SALARY EMPLOYEES
// Uses filter()
// ============================================
 
function filterHighSalaryEmployees() {
 
    console.log("\n===== SALARY ABOVE ₹40,000 =====");
 
    let highSalaryEmployees = employees.filter(function(employee) {
 
        return employee.salary > 40000;
 
    });
 
    console.log(
        "Number of employees:",
        highSalaryEmployees.length
    );
 
    highSalaryEmployees.forEach(function(employee) {
 
        displayEmployee(employee);
 
    });
}
 
 
// ============================================
// 5. CALCULATE TOTAL SALARY
// Uses reduce()
// ============================================
 
function calculateTotalSalary() {
 
    console.log("\n===== TOTAL SALARY =====");
 
    let totalSalary = employees.reduce(function(total, employee) {
 
        return total + employee.salary;
 
    }, 0);
 
    console.log("Total Employees :", employees.length);
    console.log("Total Salary    : ₹" + totalSalary);
}
 
 
// ============================================
// 6. SORT BY SALARY
// Uses sort()
// ============================================
 
function sortBySalary() {
 
    console.log("\n===== SALARY: HIGHEST TO LOWEST =====");
 
    let sortedEmployees = [...employees];
 
    sortedEmployees.sort(function(a, b) {
 
        return b.salary - a.salary;
 
    });
 
    sortedEmployees.forEach(function(employee, index) {
 
        console.log("\nRank:", index + 1);
 
        displayEmployee(employee);
 
    });
}
 
 
// ============================================
// 7. DELETE EMPLOYEE
// Uses findIndex() + splice()
// ============================================
 
function deleteEmployee() {
 
    console.log("\n===== DELETE EMPLOYEE =====");
 
    let id = Number(prompt("Enter Employee ID:"));
 
    let index = employees.findIndex(function(employee) {
 
        return employee.id === id;
 
    });
 
    if (index !== -1) {
 
        let deletedEmployee = employees[index];
 
        employees.splice(index, 1);
 
        console.log("\nEmployee deleted successfully!");
 
        displayEmployee(deletedEmployee);
 
    } else {
 
        console.log("Employee not found.");
 
    }
}
 
 
// ============================================
// MENU
// Uses SWITCH + LOOP
// ============================================
 
function menu() {
 
    let choice;
 
    do {
 
        choice = prompt(
`
========================================
      EMPLOYEE MANAGEMENT SYSTEM
========================================
 
1. Display All Employees
2. Add Employee
3. Search Employee
4. Filter High Salary Employees
5. Calculate Total Salary
6. Sort By Salary
7. Delete Employee
8. Exit
 
Enter your choice:
`
        );
 
        switch (choice) {
 
            case "1":
                displayEmployees();
                break;
 
            case "2":
                addEmployee();
                break;
 
            case "3":
                searchEmployee();
                break;
 
            case "4":
                filterHighSalaryEmployees();
                break;
 
            case "5":
                calculateTotalSalary();
                break;
 
            case "6":
                sortBySalary();
                break;
 
            case "7":
                deleteEmployee();
                break;
 
            case "8":
                console.log(
                    "Thank you for using Employee Management System!"
                );
                break;
 
            default:
                console.log(
                    "Invalid choice! Please enter 1 to 8."
                );
        }
 
    } while (choice !== "8");
}
 
 
// ============================================
// START PROGRAM
// ============================================
 
menu();
 