let n = 5;

for (let i = 0; i < n; i++) {

    let row = "";

    // Print spaces
    for (let s = 0; s < i; s++) {
        row += " ";
    }

    // First number
    row += "1 ";

    // Middle numbers
    if (i === 0) {
        row += "4 6 4 ";
    } else if (i === 1) {
        row += "3 3 ";
    } else if (i === 2) {
        row += "2 ";
    } else if (i === 3) {
        row += "1 ";
    }

    // Last number
    if (i !== 4) {
        row += "1";
    }

    console.log(row.trim());
}