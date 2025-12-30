let str1 = prompt("Nhập chuỗi thứ nhất:");
let str2 = prompt("Nhập chuỗi thứ hai:");

let same = true;

// Bước 1: so sánh độ dài
if (str1.length !== str2.length) {
    same = false;
} else {
    // Bước 2: so sánh từng ký tự
    for (let i = 0; i < str1.length; i++) {
        if (str1[i] !== str2[i]) {
            same = false;
            break;
        }
    }
}

if (same) {
    document.write("Hai chuỗi giống nhau");
} else {
    document.write("Hai chuỗi KHÔNG giống nhau");
}