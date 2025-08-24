const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".from select");
const dropdowns1 = document.querySelectorAll(".to select");
const btn = document.querySelector(".newbutton");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for(let select of dropdowns){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        select.append(newOption,"\n");
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    })
}

for(let select of dropdowns1){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        select.append(newOption,"\n");
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", async (evt)=> {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal=="" || amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    console.log(fromCurr.value,toCurr.value);
    const newURL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`
    let response = await fetch(newURL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalvalue = rate*amtVal;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalvalue} ${toCurr.value}`;
    console.log(rate,finalvalue);
});