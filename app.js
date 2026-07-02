const dropDowns = document.querySelectorAll(".drop-down select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const amount = document.querySelector(".amount input");
const msg = document.getElementById("msg");

for(let select of dropDowns){
    for(const currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode ==="USD"){
            newOption.selected = "selected";
        }
        else if(select.name === "to" && currCode ==="INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(e)=>{
        updateFlag(e.target);
    });
}
let updateFlag = (element)=>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newSrc;
}
let updateExchangerate = async()=>{
    if(amount.value <1 || amount.value === ""){
        amount.value = 1;
    }
    let url = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    try{
        let response = await fetch(url);
        let data = await response.json();
        let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
        const amtVal = Number(amount.value);
        const finalAmount = rate*amtVal;
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    }catch(error){
        console.log("unable to fetch the currency");
    }
}
btn.addEventListener("click",(e)=>{
    e.preventDefault();
    updateExchangerate();
});
window.addEventListener("load",(e)=>{
    e.preventDefault();
    updateExchangerate();
});
