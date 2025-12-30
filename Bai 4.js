let str = "hoc lap trinh javascript";
let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
        count++;
    }
}

// số từ = số dấu cách + 1
count = count + 1;

document.write("Số từ là: " + count);