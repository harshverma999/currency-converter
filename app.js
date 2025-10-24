const Base_url = "https://latest.currency-api.pages.dev/v1/currencies";

const selects = document.querySelectorAll(".select select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for(let select of selects){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        
        if (select.name === "from" && currCode === "INR"){
            newOption.selected = true;
        }else if(select.name === "to" && currCode === "USD"){
            newOption.selected = true;
        }
    select.append(newOption);
}
    select.addEventListener("change", (evt) => {
        console.log(evt);
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode]
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    
    upadteExchangeRate();
    
    
});

const upadteExchangeRate = async() => {

    let amount = document.querySelector("form input");
    let finalAmt = amount.value;

    if(finalAmt === "" || finalAmt < 1){
        finalAmt = 1;
        amount.value = "1";
    }
 
    const URL = `${Base_url}/${fromCurr.value.toLowerCase()}.json`;
    
    let response = await fetch(URL);
    let data = await response.json();  
    
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let convertedAmt = (finalAmt * rate).toFixed(2);

    msg.innerText = `${finalAmt} ${fromCurr.value} = ${convertedAmt} ${toCurr.value} `;
}

window.addEventListener("load",()=>{
    upadteExchangeRate();
})




