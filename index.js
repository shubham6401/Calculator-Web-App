let input=document.getElementById("text-box");
let buts=document.querySelectorAll(".calc-num");
// let buttons=Array.from(buts);
let string="";
buts.forEach((button)=>{
    button.addEventListener("click",(event)=>{
        let element=event.target.innerHTML;
        if(element==="CE"){
            string="";
            input.value=string;
        }
        else if(element==="BACK/DEL"){
            string=string.substring(0,string.length-1);
            input.value=string;

        }
        else if(element==="="){
            try{
                input.value=eval(string);
            }
            catch{
                input.value="Error";


            }
            
        }
        else{
            string+=element;
            input.value=string;
        }
        // console.log(event.target.innerHTML);
    });

});


