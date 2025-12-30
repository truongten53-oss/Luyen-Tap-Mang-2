let arr =  ['1','2','3','4','5','6'];
let size = arr.length;
let count = 0 ;

for (i = 0 ; i < size ; i++) {
    if (arr[i] >= '0' && arr[i] <= '9') {
        count++;
    }
}
document.write("Số ký tự số trong mảng là: " + count);