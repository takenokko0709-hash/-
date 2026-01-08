let timer = null;
let running =false;

const timescreen = document.getElementById("time");

function start(){
    clearInterval(timer);
    document.getElementById("time").innerText = "10:00";
    running=false
    if(running) return;
    if (inputVal>864000000){
        alert("設定時間が長すぎます！");
            clearInterval(timer);
             document.getElementById("time").innerText = "10:00";
             
        }
    const inputVal = document.getElementById("inputTime").value;
    let timeleft = parseInt(inputVal);
    const timescreen=document.getElementById("time");

    timescreen.innerText = timeleft;

    running= true;

    

    

    screentime(timeleft);

    timer = setInterval(() => {
        timeleft--;
        screentime(timeleft);

        if (timeleft<= 0){
            clearInterval(timer);
            running = false;
            alert("時間切れです")
        }
    },1000);
} 

function reset(){
        
        clearInterval(timer);
        running=false;
        updateView();
    }

function updateView() {
    if(!running){
        const inputVal = document.getElementById("inputTime").value;
        const timeleft = parseInt(inputVal) ||0;
        screentime(timeleft);
    }
}
function screentime(s){
        const m = Math.floor(s / 60);
        const sec = s % 60;

        const dm =String(m).padStart(2,"0");
        const ds = String(sec).padStart(2,"0");
        timescreen.innerText = `${dm}:${ds}`;
    }