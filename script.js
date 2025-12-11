let icon=document.querySelectorAll(".icons")
let search=document.querySelector(".input-search")
let clickmenu=document.querySelector(".click-menu")
let footer=document.querySelector(".footer")
let menu=document.querySelector(".menu")
let menuicons=document.querySelectorAll(".icon")

icon.forEach(function(elem){
elem.addEventListener("mouseenter",function(){
    elem.style.backgroundColor="#e1dede"
    elem.style.scale="1.1"
})
elem.addEventListener("mouseleave",function(){
    elem.style.backgroundColor=""
    elem.style.scale="1"
})
})

search.addEventListener("click",function(){
   
   clickmenu.style.transform="translate(0%,0%)"
   clickmenu.style.transition="0.5s"
   clickmenu.style.pointerEvent="nona"
})

clickmenu.addEventListener("click",function(){
    setTimeout(() => {
          clickmenu.style.transform="translate(-0%,110%)"
       clickmenu.style.transition="0.5s"
    }, 100);

})






// MAIN MENU DIV

menu.className = "menu";

// ---------------- TOP MENU ----------------
let topMenu = document.createElement("div");
topMenu.className = "top-menu";

// icons list
let icons = [
    "ri-scissors-2-line",
    "ri-file-copy-line",
    "ri-chat-forward-line",
    "ri-delete-bin-line"
];

icons.forEach(icon => {
    let h4 = document.createElement("h4");
    let i = document.createElement("i");
    i.className = icon;
    h4.appendChild(i);
    topMenu.appendChild(h4);
});

menu.appendChild(topMenu);

// HR
menu.appendChild(document.createElement("hr"));


// ---------------- COMMANDS LIST ----------------
let commandsList = [
    "Open",
    "Run as administrator",
    "Open file location",
    "Unpin from start",
    "Compress to ZIP file",
    "Copy as path",
    "Properties"
];

commandsList.forEach(cmd => {
    let cmdDiv = document.createElement("div");
    cmdDiv.className = "commands";

    let h4 = document.createElement("h4");
    h4.innerText = cmd;

    cmdDiv.appendChild(h4);
    menu.appendChild(cmdDiv);
});

// HR2
menu.appendChild(document.createElement("hr"));


// ---------------- BOTTOM COMMANDS ----------------
let bottom = document.createElement("div");
bottom.className = "bottom-commands";

let h4Bottom = document.createElement("h4");
h4Bottom.innerText = "Show more options";

let h5Bottom = document.createElement("h5");
h5Bottom.innerText = "Shift+F10";

bottom.appendChild(h4Bottom);
bottom.appendChild(h5Bottom);

menu.appendChild(bottom)


// FINALLY — append to body

document.addEventListener("contextmenu",function(e){
    e.preventDefault();
    menu.style.position="absolute"
    
    menu.style.left=e.pageX+"px"    
    menu.style.top=e.pageY+"px"   
    menu.style.opacity=1   
    
    
    document.body.appendChild(menu);

let commands=document.querySelectorAll(".commands")
    commands.forEach(function(com){
    com.addEventListener("mouseenter",function(){
        com.style.backgroundColor="#c9c9c9ff"
        com.style.transition="0.3s"
        
        
       
    })
    com.addEventListener("mouseleave",function(){
        com.style.backgroundColor=""
        
    })
    
})

bottom.addEventListener("mouseover",function(){
     bottom.style.backgroundColor="#c9c9c9ff"
        bottom.style.transition="0.3s"
})
bottom.addEventListener("mouseleave",function(){
     bottom.style.backgroundColor=""
        
})

 

})


document.addEventListener("click",function(){
       
        document.body.removeChild(menu)
   
})


menuicons.forEach(function(elem){
elem.addEventListener("mouseenter",function(){
    elem.style.backgroundColor="#b1aeaeff"
    elem.style.width="fit-content"
  
    
})
elem.addEventListener("mouseleave",function(){
    elem.style.backgroundColor=""
    
})
})