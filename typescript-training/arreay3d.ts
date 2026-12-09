const employee : (string | number) [] [] [] = 
[ // All employee data 

      [ // Department 1 - HR

      ["Ravi", 35000],
      ["Priya", 42000],
      ["Kiran", 38000]

      ],
 
  [  //Department 2 - Finance

   [ "Anil", 50000],
   [ "Sneha",47000],
   ["Raj", 52000]

  ],
 
 [ // Department 3 - IT

    ["John", 65000],
    ["David", 70000],
    ["Mohan", 68000]

 ],

[ // Department 4 - Marketing

    ["Asha", 45000],
    ["Neha", 43000],
    ["Rohan", 48000]

]

];

   // Department 3 Employee 2 Name
   //Department 4 Employee 1 Name
  console.log("Department 3 Employee 2 Name =", employee [2][1][0] );

  console.log("Department 4 Employee 2 Name =", employee [3][0][0] );

  // Department 1 Employee 3 Salary
  // Department 2 Employee 2 Salary

  console.log("Department 1 Employee 3 Salary =", employee [0][2][1] );
  console.log("Department 2 Employee 2 Salary =", employee [1][1][1] ); 

  // complete details of Department 4 Employee 3

  console.log("complete details of Department 4 Employee 3 = ", employee [3][2]);
  
 // Print all employee names from the IT department using a loop. 

  

