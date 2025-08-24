// const URL = "https://api.adviceslip.com/advice";

// const getFacts = async () =>{
//     console.log("getting data......");
//     let response = await fetch(URL);
//     console.log(response);
// }

// const URL = "https://api.adviceslip.com/advice";
// const factPara = document.querySelector("#fact");
// const btn = document.querySelector("#btn");


// const getFacts = async () =>{
//     console.log("getting data......");
//     let response = await fetch(URL);//koi kaam ka nahi
//     console.log(response);
//     let data = await response.json();// bas iss format meh return hota hai;
//     factPara.innerText = data[0].text;
// }

// btn.addEventListener("click", getFacts);

const URL = "https://api.adviceslip.com/advice";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

const getFacts = async () => {
  console.log("getting data......");
  try {
    let response = await fetch(URL);
    let data = await response.json();
    console.log(data);
    factPara.innerText = data.slip.advice;
  } catch (error) {
    factPara.innerText = "Failed to load advice 😢";
    console.error("Error fetching advice:", error);
  }
};

btn.addEventListener("click", getFacts);
