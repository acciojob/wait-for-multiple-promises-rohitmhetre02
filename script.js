
const output = document.getElementById("output");

// Create a promise with random delay
function createPromise() {
    const startTime = Date.now();

    const randomTime = Math.floor(Math.random() * 3) + 1;

    return new Promise((resolve) => {
        setTimeout(() => {
            const timeTaken = (Date.now() - startTime) / 1000;
            resolve(timeTaken);
        }, randomTime * 1000);
    });
}

// Start all three promises
const startTime = Date.now();

const promises = [
    createPromise(),
    createPromise(),
    createPromise()
];

// Wait until all promises resolve
Promise.all(promises)
    .then((results) => {

        // Remove Loading row
        output.innerHTML = "";

        // Display individual promise results
        results.forEach((time, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>Promise ${index + 1}</td>
                <td>${time.toFixed(3)}</td>
            `;

            output.appendChild(row);
        });

        // Calculate total time
        const totalTime = (Date.now() - startTime) / 1000;

        // Display total time
        const totalRow = document.createElement("tr");

        totalRow.innerHTML = `
            <td>Total</td>
            <td>${totalTime.toFixed(3)}</td>
        `;

        output.appendChild(totalRow);
    });
