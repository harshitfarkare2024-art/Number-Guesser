let random_num = Math.floor(Math.random()*20+1);
const button = document.getElementById("button");
const user_choice=document.getElementById("inp");
const restart=document.getElementById("restart");
restart.addEventListener("click", () => {
    random_num=Math.floor(Math.random()*20+1);
    counter=1;
    document.getElementById("counter").textContent=counter;
    document.getElementById("result").textContent = "";
});
let counter=1;
button.addEventListener("click", () => {
    let num = Number(user_choice.value);
    if(num>20 || num<1){
        document.getElementById("result").textContent="Invalid Number";
    }
    else if(num>random_num){
        document.getElementById("result").textContent="Your entered number is greater";
        document.getElementById("counter").textContent=counter;
    }
    else if(num<random_num){
        document.getElementById("result").textContent="Your entered number is smaller";
        document.getElementById("counter").textContent=counter;
    }
    else{
        document.getElementById("result").textContent="Congratulations you have guessed it correctly!";
        document.getElementById("counter").textContent=`You have guessed it in ${counter} attempts`;
    }
    counter++;
});
