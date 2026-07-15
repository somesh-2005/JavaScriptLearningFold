let btn = document.querySelector("button");

// btn.addEventListener("click", async () => { // As getFacts() is an async function so to resolve the promise we also have to make this as async function
//     let fact = await getFacts();
//     // console.log(fact);
//     let p = document.querySelector("#result");
//     p.innerText = fact;
// });

// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     try {
//         const res = await axios.get(url);
//         return res.data.fact;
//     }
//     catch (err) {
//         console.log("Error - ", err);
//         return "No fact found";
//     }
// }

let url2 = "https://dog.ceo/api/breeds/image/random";

btn.addEventListener("click", async () => {
    let link = await getImage();
    // console.log(fact);
    let img = document.querySelector("#result");
    img.setAttribute("src", link);
});

async function getImage() {
    try {
        const res = await axios.get(url2);
        return res.data.message;
    }
    catch (err) {
        console.log("Error - ", err);
        return "/";
    }
}