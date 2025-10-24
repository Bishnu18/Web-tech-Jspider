let employe=[{name:"john",dept:30,sal:1500},
    {name:"smith",dept:40,sal:2000},
    {name:"miller",dept:300,sal:1800},
    {name:"scott",dept:20,sal:900}];

    let result = employe.filter(emp => emp.sal > 1500);

console.log(result);

let student=[{name:"john",mark:90,course:"jfs"},
    {name:"smith",mark:85,course:"pfs"},
    {name:"miller",mark:76,course:"devops"},
    {name:"scott",mark:89,course:"devops"},
    {name:"ankit",mark:90,course:"jfs"},
    {name:"jacob",mark:85,course:"pfs"},
    {name:"steve",mark:76,course:"devops"},
    {name:"scott",mark:89,course:"devops"},
    {name:"john",mark:900,course:"jfs"},
    {name:"smith",mark:85,course:"pfs"},
    {name:"miller",mark:76,course:"devops"},
    {name:"scott",mark:89,course:"devops"}];

    let result1 = student.filter(stu => 
  stu.mark > 85 &&
  stu.course === "devops" &&
  stu.name.startsWith("s")
);

console.log(result1);