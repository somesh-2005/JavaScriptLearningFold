function saveToDb(data, success, failure){
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if(internetSpeed > 4){
        success();
    } else {
        failure();
    }
}

saveToDb(
    "apna college",
    () => {
        console.log("Success 1");
        saveToDb(
            "somesh",
            () => {
                console.log("Success 2");
                saveToDb(
                    "swayam",
                    () =>{
                        console.log("Success 3");
                    },
                    () => {
                        console.log("Fail 3");
                    }
                );
            },
            () => {
                console.log("Fail 2");
            }
        );
    },
    () => {
        console.log("Fail 1");
    }
);