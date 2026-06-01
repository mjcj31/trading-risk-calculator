function calculateRisk() {

    const balance = parseFloat(document.getElementById('balance').value);
    const risk = parseFloat(document.getElementById('risk').value);
    const stoploss = parseFloat(document.getElementById('stoploss').value);

    if (isNaN(balance) || isNaN(risk) || isNaN(stoploss)) {
        alert("Please fill in all fields.");
        return;
    }

    const riskAmount = balance * (risk / 100);
    const positionSize = riskAmount / stoploss;

    document.getElementById('riskAmount').innerText =
        `Risk Amount: $${riskAmount.toFixed(2)}`;

    document.getElementById('positionSize').innerText =
        `Position Size: ${positionSize.toFixed(2)} units`;
}
