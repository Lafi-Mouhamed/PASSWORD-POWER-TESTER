let pasw=document.getElementById("password");
let msg=document.getElementById("message");
let str=document.getElementById("strength");

pasw.addEventListener('input',()=>{
    if(pasw.value.length>0){
        msg.style.display="block";
    }
    else{
        msg.style.display="none";
    }
    if(pasw.value.length<4){
        str.innerHTML="weak";
        pasw.style.borderColor="#ff5925";
        msg.style.color="#ff5925";
    }
    else if(pasw.value.length>=4 && pasw.value.length<8){
        str.innerHTML="medium";
        pasw.style.borderColor="yellow"
        msg.style.color="yellow";
    }
    else if(pasw.value.length>=8){
        str.innerHTML="strong";
        pasw.style.borderColor="#26d730"
        msg.style.color="#26d730";
    }
})