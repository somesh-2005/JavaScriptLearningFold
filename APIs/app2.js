let url = "https://catfact.ninja/fact";

async function getFacts() {
    try {
        const res1 = await fetch(url);
        const data1 = await res1.json();
        console.log("data1 - ", data1.fact);

        const res2 = await fetch(url);
        const data2 = await res2.json();
        console.log("data2 - ", data2.fact);
    }
    catch (err) {
        console.log("Error - ", err);
    }

    console.log("End of the code");
}

getFacts();
