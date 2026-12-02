let nav = document.querySelector(".nav")
        window.addEventListener("click", (e)=>{
            if(e.target.closest(".toggle")){
               nav.style.display ="flex"
            }
            else{
                nav.style.display ="none";
            }
        })