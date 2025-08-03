function createToaster(config) {
  return function (content) {
    let body = document.querySelector("body");

    let container = document.createElement("div");
    container.className = `toaster w-[0px] absolute  flex justify-center items-center  bg-gray-200 border h-[40px] rounded-full border-none  
     ${
      config.postionX === "right" ? "right-5" : "left-5"
    } 
${
  config.postionY === "top" ? "top-5" : "bottom-5"
}  opacity-0 scale-[.5]  transition-all duration-300 ease-out 

shadow-[2px_2px_30px_1Px_#8EC5FF]

${(config.postionX==="left" && config.postionY==="top")?"rounded-tl-xs":"rounded-full" }
${(config.postionX==="left" && config.postionY==="bottom")?"rounded-bl-xs":"rounded-full" }
${(config.postionX==="right" && config.postionY==="top")?"rounded-tr-xs":"rounded-full" }
${(config.postionX==="right" && config.postionY==="bottom")?"rounded-br-xs":"rounded-full" }

`;

    document.addEventListener("DOMContentLoaded", () => {
      body.appendChild(container);

      setTimeout(() => {
        container.classList.add("opacity-100", "scale-[1]", "w-[300px]");
      }, 100);

      setTimeout(() => {
        container.textContent = content;
      }, 800);
    });

    setTimeout(() => {
      container.classList.remove("opacity-100", "scale-[1]", "w-[300px]");
      container.classList.add("opacity-0", "scale-[.5]", "w-[0px]");

      setTimeout(() => {
        container.remove();
      }, 300);
    }, 5000);
  };
}

let toaster = createToaster({
  postionX: "left",
  postionY: "top",
  bg: "bg-white",
  text: "text-black",
});

// toaster("Hey this is my Website!")
toaster("Hey this is my Website number 2!");

// const style = document.createElement("style");
// style.textContent = `
//   .toaster::after {
//     content: "";
//     position: absolute;
//     top: -10px;
//     left: 0;
//     width: 10px;
//     height: 10px;

//     pointer-events: none;
//   }
// `;
// document.head.appendChild(style);
