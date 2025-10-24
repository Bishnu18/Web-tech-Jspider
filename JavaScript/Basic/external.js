document.write("im from external js file");
document.writeln("hello");
document.write("world");
console.log("i am from console");
console.log("hi");
console.log("good morning");
document.writeln("<h1>Heading</h1>");
console.log("<h1>Heading</h1>");
document.writeln(`<ul>
    <li>Mango</li>
    <li>Apple</li>
    </ul>`);


document.writeln(`<table border="5" cellpadding="5">
    <thead>
        <tr>
            <th>Table Heading</th>
            <th>Table Heading</th>
            <th>Table Heading</th>
        </tr>
        <tr>
            <td>table data</td>
            <td>table data</td>
            <td>table data</td>
        </tr>
        <tr>
            <td>table data</td>
            <td colspan="2">
                <table border="5" cellpadding="5">
                    <tr>
                        <th>Table Heading</th>
                        <th>Table Heading</th>
                        <th>Table Heading</th>
                    </tr>
                    <tr>
                        <td>table data</td>
                        <td>table data</td>
                        <td>table data</td>
                    </tr>
                    <tr>
                        <td>table data</td>
                        <td>table data</td>
                        <td>table data</td>
                    </tr>
                    <tr>
                        <td>table data</td>
                        <td>table data</td>
                        <td>table data</td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td>table data</td>
            <td>table data</td>
            <td>table data</td>
        </tr>
    </thead>
   </table> `)


    // document.writeln("Good");
    // document.writeln("morning");
    // document.writeln("<br>");
    document.writeln("<h2>Your Cart</h2>");
    document.writeln("<h2>Products</h2>");
      document.writeln('<button onclick="addToCart(\'Apple\', 2)">Apple </button><br><br>');
      document.writeln('<button onclick="addToCart(\'Banana\', 1)">Banana </button><br><br>');
      document.writeln('<button onclick="addToCart(\'Orange\', 3)">Orange </button><br><br>');

    