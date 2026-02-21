const fs = require("fs");
function dv(v, b) {
    let r = 0n, d = "0123456789abcdefghijklmnopqrstuvwxyz";
    for (let c of v.toLowerCase()) r = r * BigInt(b) + BigInt(d.indexOf(c));
    return r;
}
function slv(f) {
    const d = JSON.parse(fs.readFileSync(f, "utf8"));
    const k = d.keys.k, p = [];
    for (let i in d) if (i !== "keys") p.push({ x: BigInt(i), y: dv(d[i].value, parseInt(d[i].base)) });
    const s = p.slice(0, k);
    let n = 0n, m = 1n;
    for (let i = 0; i < k; i++) {
        let u = s[i].y, v = 1n;
        for (let j = 0; j < k; j++) {
            if (i === j) continue;
            u *= -s[j].x; v *= (s[i].x - s[j].x);
        }
        n = n * v + u * m; m *= v;
    }
    return n / m;
}
console.log("Secret 1: " + slv("testcase1.json"));
console.log("Secret 2: " + slv("testcase2.json"));
