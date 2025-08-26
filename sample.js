document.addEventListener("DOMContentLoaded",function(){
   //===========================================================================================
//[1.] hero button(as a variable)
const heroBtn=document.querySelector(".hero button");

///selecting section itself
const heroSection=document.querySelector(".hero");

////Added a "click event" to the button
heroBtn.addEventListener("click",()=>{

   ////Showed a pop-up message box
    alert("Be carefull !!!!\n Welcome to the Indian Defence Forces Website  ");

///Changed text content of <h1>
heroSection.querySelector("h1").textContent="Join Indian defence Today !";
heroSection.querySelector("p").textContent="FAMILY ALWAYS FIRST THEN NATION !";

//// Changed text content of button
heroBtn.textContent="welcome commando";

});

//////===============================================================================================
///[2] card Titles Color Change
////======================================================================================================

////Select all <h3> elements with class "card"
const cards=document.querySelectorAll(".card h3");

/////create an array of 3 colors
const colors=["#e74c3c","#3498db","#f1c40f"];

//// go through each card one by one
cards.forEach((ele, index)=>{

/// change the text color of each <h3> to one of rhe colors
    ele.style.color=colors[index];
});



//////===============================================================================================
///[2] NOTICE BOARD BLINK
////======================================================================================================


const notice = document.querySelector("aside p");

let visible=true;

setInterval(()=>{

    notice.style.visibility=visible?"hidden":"visible";

    visible=!visible;
},1000);


/////==================================================================================

/////[3] form submission validation

////==================================================================================

const form=document.querySelector("form");

const genderInputs = document.querySelectorAll('input[name="gender"]');

const divisonSelect= document.querySelector('select');

form.addEventListener("submit",function(e){
    e.preventDefault();
    
    const name = form.querySelector('input[type=text]').value;

    const email = form.querySelector('input[type=email]').value;

    if(name===""  ||  email===""){

        alert("Please fill all required fields!")
        return;
    }

    let gender="";

    genderInputs.forEach(input=> {
        if(input.checked){
            gender=input.nextSibling.textContent.trim();
        
        }
    })
    if (gender==='Male' && divisonSelect.value==='Army'){
        alert(`Army Suits on your profile,${name}!`);
    }
    else if(gender==='Female' && divisonSelect.value==='Navy'){
        alert(`Navy Suits on your profile,${name}!`);

    }
    else{
        alert(`thank you ${name}! your application has been successfully submitted.`)
    }
    form.reset();

})


})