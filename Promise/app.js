function saveToDb(data){
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;
        if(internetSpeed > 5){
            resolve("success");
        } else {
            reject("failure");
        }
    });
}

//Using variable
// let request = saveToDb("data");

// request.then(() => {
//     console.log("Data saved successfully");
//     console.log(request);
// })
// .catch(() => {
//     console.log("Data not saved");
//     console.log(request);
// });


//Without using variable
saveToDb("data")
    .then((result) => {
        console.log("Data 1 saved");
        console.log("Promise result: ",result);
        return saveToDb("data 2");
    })
    .then((result) => {
        console.log("Data 2 saved");
        console.log("Promise result: ",result);
        return saveToDb("data 3");
    })
    .then((result) => {
        console.log("Data 3 saved");
        console.log("Promise result: ",result);
    })
    .catch((error) => {
        console.log("Data not saved");
        console.log("Promise error: ",error);
    });