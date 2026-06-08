const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

function gcd(a, b) {
    while (b !== 0n) {
        const t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(a, b) {
    return (a / gcd(a, b)) * b;
}

app.get('/app/valuznnicartem_gmail_com', (req, res) => {
    res.set('Content-Type', 'text/plain');

    const x = req.query.x;
    const y = req.query.y;

    const isValidNatural = (n) => /^[1-9]\d*$/.test(n);

    if (!isValidNatural(x) || !isValidNatural(y)) {
        return res.send('NaN');
    }

    const a = BigInt(x);
    const b = BigInt(y);

    const result = lcm(a, b);

    res.send(result.toString());
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});