    let p1 = 0;
    let p2 = 0;
    let temp = 0;
    let c1 = 0;
    let c2 = 0;

    function start() {
        let x = parseInt(Math.random() * 6);

     

        if(x == 0){
        temp++;
    }
       
        if (temp % 2 == 0) {

            let ele = document.getElementById("p5");
            ele.innerHTML = x;

            p1 += x;
        
            let ele3 = document.getElementById("p2");
            ele3.innerHTML = p1;
            
            
        }

        else {

            let ele1 = document.getElementById("pp5")
            ele1.innerHTML = x;

            p2 += x;
            let ele2 = document.getElementById("pp2");
            ele2.innerHTML = p2;
            
        }


     
        if(x==1){
            
           const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-one.png";

   
      diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 2";
    
           
        }
        else  if(x==2){
            
                     const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-two.png";

   
     diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 2";
 
           
            
          } 
        else  if(x==3){

              const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-three.png";

   
     diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 2";
          }
          else  if(x==4){
            
                  const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-four.png";

   
    diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 3";

          }
          else  if(x==5){
                const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-five.png";

   
     diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 2";
          }
          else  if(x==6){
                  const diceImg = document.getElementById("img1");
    diceImg.src = "images/dice-six-faces-six.png";

     diceImg.style.animation = "none";
    void diceImg.offsetWidth;
    diceImg.style.animation = "spin 0.2s linear 2";
          }
        
          else if(x==0){
                        x+=1
            
          }
          else{
            document.getElementById("img1").alert="wrong value";
          }
       
        
       
       
      
    }


    function final_Win() {
            if (p1 > p2) {
                alert("player 1 winner!" + p1 )
            }
            else if (p1 < p2) {
                alert("player 2 winner!" + p2)
            }
            else {
                alert("match Draw")

            
            }
            reset()

        }

    function reset() {
        location.reload()    }