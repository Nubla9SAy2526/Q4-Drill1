function checkConsumption() {
    let unit = document.getElementById("units").value;
    let unitstat = document.getElementById("unitstat");

    if (unit == "") {
        window.alert("Please enter a number :) !");
        return;
    }

    let units = Number(unit);

    if (units >= 0 && units <= 100) {
        window.alert("Discounted electricity rates apply.");
        unitstat.innerHTML = "Lifeline Consumer - Discounted electricity rates";
    } 
    else if (units >= 101 && units <= 200) {
        window.alert("Normal residential rate");
        unitstat.innerHTML = "Low Consumption - Normal residential rate";
    } 
    else if (units >= 201 && units <= 300) {
        window.alert("Typical electricity usage");
        unitstat.innerHTML = "Average Consumption - Typical electricity usage";
    } 
    else if (units >= 301 && units <= 500) {
        window.alert("High electricity usage");
        unitstat.innerHTML = "High Consumption - Higher electricity usage";
    } 
    else {
        window.alert("Heavy electricity users");
        unitstat.innerHTML = "Very High Consumption - Heavy electricity users";
    }
}