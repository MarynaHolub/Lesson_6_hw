function quickSort(array, start = 0, end = array.length - 1) {
    console.log(`quickSort: start=${start}, end=${end}, array=`, [...array]);

    if (start < end) {
        let indexPivot = partition(array, start, end);
        console.log(`Опорный элемент на позиции: ${indexPivot}`);

        quickSort(array, start, indexPivot - 1);
        quickSort(array, indexPivot + 1, end);
    }
    return array;
}

function partition(array, start, end) {
    let mid = Math.floor((start + end) / 2);
    let pivot = array[mid];
    console.log(`Опорный элемент: array[${mid}] = ${pivot}`);

    swap(array, mid, end);
    console.log(`После перемещения опорного в конец:`, [...array]);

    let indexPivot = start;

    for (let i = start; i < end; i++) {
        if (array[i] <= pivot) {
            swap(array, i, indexPivot);
            indexPivot++;
        }
    }
    swap(array, end, indexPivot);
    console.log(`После partition:`, [...array]);

    return indexPivot;
}

function swap(array, first, second) {
    let temp = array[first];
    array[first] = array[second];
    array[second] = temp;
}

const array = [44, 14, 15, 10, 3, 11, 50, 7];
console.log("Исходный массив:", [...array]);
console.log("Отсортированный массив:", quickSort([...array]));


// ---------------------

function quickSortDescending(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[Math.floor(arr.length / 2)];
    const left = [];
    const right = [];
    const equal = [];

    for (let element of arr) {
        if (element > pivot) {
            left.push(element);
        } else if (element < pivot) {
            right.push(element);
        } else {
            equal.push(element);
        }
    }

    return [...quickSortDescending(left), ...equal, ...quickSortDescending(right)];
}

// const array = [44, 14, 15, 10, 3, 11, 50, 7];


console.log(array);
console.log(quickSortDescending([...array]));      