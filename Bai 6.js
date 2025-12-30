let arr = ['a', '-', 'b', '-', 'c', 'd', '-'];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === '-') {
        arr[i] = '_';
    }
}

document.write(arr.join(""));