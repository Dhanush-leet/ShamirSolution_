# 🔐 Shamir Secret Reconstruction via Polynomial Interpolation

A Java implementation that reconstructs the constant term of a polynomial using **Lagrange Interpolation**, inspired by the mathematical foundation of Shamir’s Secret Sharing Scheme.

This project demonstrates threshold-based secret recovery using arbitrary precision arithmetic (`BigInteger`).

---

## 📖 Abstract

Given multiple encoded shares of a polynomial in different number bases, the system dynamically reconstructs the polynomial using a threshold `k` and extracts the secret by evaluating the polynomial at:

    f(0)

Instead of rebuilding the full polynomial explicitly, the implementation directly computes the constant term using Lagrange basis polynomials.

---

## 🧠 Mathematical Foundation

A polynomial of degree `m` is uniquely determined by `m + 1` distinct points.

If:

- `n` = total shares  
- `k` = threshold  
- Degree = `k - 1`  

Then the secret is embedded as the constant coefficient:

    a₀

### Lagrange Interpolation Formula

f(x) = Σ ( yᵢ * Π (x - xⱼ) / (xᵢ - xⱼ) )  
where j ≠ i

To retrieve the secret:

    Secret = f(0)

This guarantees deterministic reconstruction using any valid `k` shares.

---

## 📌 Problem Model

Each share is provided in JSON format:

```json
{
  "k": 3,
  "shares": {
    "1": {
      "base": "10",
      "value": "4"
    },
    "2": {
      "base": "2",
      "value": "111"
    },
    "3": {
      "base": "10",
      "value": "12"
    }
  }
}
````

### Interpretation

* Key (`"2"`) → x-coordinate
* `"base"` → numerical base of y-value
* `"value"` → encoded y-value

All shares are converted to base 10 using `BigInteger` before interpolation.

---

## ⚙️ Implementation Details

| Feature              | Description            |
| -------------------- | ---------------------- |
| Language             | Java                   |
| Large Number Support | BigInteger             |
| JSON Parsing         | org.json               |
| Algorithm            | Lagrange Interpolation |
| Time Complexity      | O(k²)                  |

### Key Characteristics

* Fully dynamic JSON parsing
* No hardcoding of values
* Exact division ensured during interpolation
* Supports arbitrarily large integers
* Deterministic secret recovery

---

## 🧮 Computational Complexity

* Base Conversion → O(n)
* Interpolation → O(k²)
* Dominant Cost → BigInteger arithmetic for large inputs

---

## 🧪 Verified Test Results

| Test Case | Threshold (k) | Secret         |
| --------- | ------------- | -------------- |
| Case 1    | 3             | 3              |
| Case 2    | 7             | 79836264049851 |

---

## 🔐 Cryptographic Perspective

Classical Shamir Secret Sharing operates in a finite prime field (mod p).

This implementation reconstructs the polynomial over integers because:

* The problem statement does not specify modular arithmetic.
* Exact division holds due to polynomial properties.

This demonstrates:

* Threshold-based reconstruction
* Polynomial uniqueness
* Deterministic secret recovery

---

## ▶️ How to Run

### Compile

```
javac -cp json.jar;. Main.java
```

### Run

```
java -cp json.jar;. Main input.json
```

---

## 📂 Project Structure

```
.
├── Main.java
├── input.json
└── json.jar
```

---

## 🚀 Applications

* Threshold cryptography
* Distributed key management
* Secure multiparty computation
* Fault-tolerant secret storage

---

## 👨‍💻 Author

**Dhanush**
Backend Engineer | Cryptography Enthusiast
Java • System Design • Distributed Systems
