let count = 0;

let btn = document.getElementById("incrementBtn");
let counter = document.getElementById("counter");

btn.onclick = function () {
    alert(count);
    count++;
    counter.innerHTML = count;
};