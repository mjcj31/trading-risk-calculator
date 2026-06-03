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

function calculateRR() {

    const entry = parseFloat(document.getElementById('entryPrice').value);
    const stop = parseFloat(document.getElementById('stopLossPrice').value);
    const target = parseFloat(document.getElementById('takeProfitPrice').value);

    if (isNaN(entry) || isNaN(stop) || isNaN(target)) {
        alert("Please fill in all fields.");
        return;
    }

    const risk = Math.abs(entry - stop);
    const reward = Math.abs(target - entry);

    if (risk === 0) {
    alert("Risk cannot be zero.");
    return;
    }

    const rr = reward / risk;

    document.getElementById('riskResult').innerText =
        `Risk: ${risk.toFixed(2)}`;

    document.getElementById('rewardResult').innerText =
        `Reward: ${reward.toFixed(2)}`;

    document.getElementById('rrResult').innerText =
        `Risk/Reward Ratio: ${rr.toFixed(2)} : 1`;
}
