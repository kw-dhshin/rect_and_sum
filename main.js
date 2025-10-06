function draw_rect(w, h) {
    for (let i = 0; i < h; i++) {
        let row = "";
        for (let j = 0; j < w; j++) {
            row += "*";
        }
        console.log(row);
    }
    return;
}

function inclusive_sum(a, b) {
    // TODO: return the sum of all integers from a to b (inclusive).
    //       If a > b, return -1.
    return -1;
}

console.log("[draw_rect] result: ");
draw_rect(3, 5);

console.log("[inclusive_sum] result: " + inclusive_sum(5, 10));
