const semester : (string|number)[][][] =

[ //All semester to be added 

    [ // Sem 1

        ["Mathematics I", 78],
        ["Physics", 85],
        ["Chemistry",91],
        ["Computer Programming",74],
        ["Engineering Drawing",88],
        ["Basic Electrical Eng.",79]

    ],
    
    [  // Sem 2
        ["Mathematics II",82],
        ["Mechanics",77],
        ["Environmental Sci.", 93],
        ["Basic Electronics",69],
        ["Engineering Physics",84],
        ["Engineering Graphics",90]

    ],
    

    [ // sem 3
        ["Data Structures",88],
        ["Discrete Mathematics",81],
        ["Digital Electronics",76],
        ["Operating Systems",92],
        ["Signals and Systems",85],
        ["Object-Oriented Prog.",78]

    ],
 

    [ // sem4 
        ["Algorithms",91],
        ["Computer Networks",73],
        ["Database Systems", 89],
        ["Microprocessors", 80],
        ["Communication Eng.", 76],
        ["Software Engineering",87]

    ] ,

    [ // Sem 5

        ["Probability & Stats",86] ,
        ["Machine Learning",88],
        ["Compiler Design",84],
        ["Theory of Computation",95],
        ["Embedded Systems",75 ],
        ["Computer Graphics",90]


    ]

];
 
// printing Semester 3 >> Subject 4 and Subject 5 Names.

console.log("Semester 3 - Subject 4 Name is =" , semester [2] [3] [0])

console.log("Semester 3 - Subject 5 Name is =" , semester [2] [4] [0])

// Printing  Semester 5 - Subject 3 and Subject 6 marks

console.log("Semester 5 - Subject 3 mark is =" , semester [4] [2] [1] );

console.log("Semester 5 - Subject 6 mark is =" , semester [4] [5] [1] );



