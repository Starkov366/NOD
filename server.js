const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

function gcd(a, b) {
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
}

app.get('/valuznnicartem_gmail_com', (req, res) => {
    let x = req.query.x;
    let y = req.query.y;
    
    // ПРИНУДИТЕЛЬНО устанавливаем Content-Type
    res.set('Content-Type', 'text/plain');
    
    const isValidNatural = (n) => {
        const num = Number(n);
        return Number.isInteger(num) && num > 0 && !isNaN(num);
    };
    
    if (!isValidNatural(x) || !isValidNatural(y)) {
        return res.send('NaN');
    }
    
    const result = lcm(parseInt(x), parseInt(y));
    res.send(result.toString());
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});