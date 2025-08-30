document.addEventListener("DOMContentLoaded", () => {
    const elementMain = document.querySelector(".mainSection");
    const elementItem1 = document.querySelector("#item1 > h2");
    const elementItem2 = document.querySelector("#item2 > h2");
    const elementItem3 = document.querySelector("#item3 > h2");
    const elementItem1Text1 = document.querySelector("#item1");
    const elementItem1Text2 = document.querySelector("#item2");
    const elementItem1Text3 = document.querySelector("#item3");
    const elementTitle = document.querySelector("title");
    
    function moveText() {
        elementMain.style.flexDirection = "column";
        elementMain.style.alignItems = "center";
    }

    function changeTitle() {
        elementTitle.text = "HTML & CSS: Curso práctico avanzado";
    }

    function changeText() {
        elementItem1.style.color = "#ff00ddff";
        elementItem2.style.color = "#ff00ddff";
        elementItem3.style.color = "#ff00ddff";
        elementItem1Text1.style.font = "Times New Roman";
        elementItem1Text1.style.color = "#ff00ddff";
        elementItem1Text2.style.font = "Times New Roman";
        elementItem1Text2.style.color = "#ff00ddff";
        elementItem1Text3.style.font = "Times New Roman";
        elementItem1Text3.style.color = "#ff00ddff";
    }

    document.querySelector(".buttonsSection button:nth-child(1)").onclick = moveText;
    document.querySelector(".buttonsSection button:nth-child(2)").onclick = changeTitle;
    document.querySelector(".buttonsSection button:nth-child(3)").onclick = changeText;
});