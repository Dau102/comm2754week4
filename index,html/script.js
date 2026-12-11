fetch("data.csv")
.then(res => res.text())
.then(text => {
    const lines = text.trim().split("\n");
    const header = lines[0].split(",");
    const rows = lines.slice(1);

    const data = rows.map(line => {
        const [city, value] = line.split(",");
        return {
            City: city,
            NO2_AnnualMean: Number(value)
        }
    });

    // 填充表格
    const tableBody = document.getElementById("table-body");
    data.forEach(row => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${row.City}</td><td>${row.NO2_AnnualMean}</td>`;
        tableBody.appendChild(tr);
    });

    // 柱状图
    const ctx = document.getElementById("chart").getContext("2d");
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: data.map(d => d.City),
            datasets: [{
                label: "NO2 Annual Mean",
                data: data.map(d => d.NO2_AnnualMean),
                backgroundColor: "#34678f"
            }]
        }
    });
})
.catch(err => console.error("加载csv失败：", err));
