const fs = require('fs');

function decodeValue(value, base) {
    let res = 0n;
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    for (let char of value.toLowerCase()) {
        const digitValue = BigInt(digits.indexOf(char));
        res = res * BigInt(base) + digitValue;
    }
    return res;
}

function lagrange(points, k) {
    let numTotal = 0n;
    let denTotal = 1n;
    for (let i = 0; i < k; i++) {
        let num = points[i].y;
        let den = 1n;
        for (let j = 0; j < k; j++) {
            if (i === j) continue;
            num *= -points[j].x;
            den *= (points[i].x - points[j].x);
        }
        numTotal = numTotal * den + num * denTotal;
        denTotal = denTotal * den;
    }
    return numTotal % denTotal === 0n ? numTotal / denTotal : null;
}

function solve(filePath) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const k = data.keys.k;
    const points = [];
    for (let key in data) {
        if (key === 'keys') continue;
        points.push({ x: BigInt(key), y: decodeValue(data[key].value, parseInt(data[key].base)) });
    }
    
    // Outlier detection: find secret with maximum frequency among combinations of k points
    const secrets = {};
    let maxFreq = 0;
    let finalSecret = null;
    
    function combinations(arr, k, start, current) {
        if (current.length === k) {
            const s = lagrange(current, k);
            if (s !== null) {
                const sStr = s.toString();
                secrets[sStr] = (secrets[sStr] || 0) + 1;
                if (secrets[sStr] > maxFreq) {
                    maxFreq = secrets[sStr];
                    finalSecret = sStr;
                }
            }
            return;
        }
        for (let i = start; i < arr.length; i++) {
            current.push(arr[i]);
            combinations(arr, k, i + 1, current);
            current.pop();
        }
    }
    
    combinations(points, k, 0, []);
    return finalSecret;
}

try {
    console.log('Secret for Test Case 1:', solve('testcase1.json'));
    console.log('Secret for Test Case 2:', solve('testcase2.json'));
} catch (e) {
    console.error(e);
}