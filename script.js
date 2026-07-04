const upload=document.querySelector(".upload-box");
const view=upload.querySelector("img");
const file=upload.querySelector("input");
const width_inp=document.querySelector(".width input")
const height_inp=document.querySelector(".height input")
const dwn_btn=document.querySelector(".dwn-btn")
const qualityInput=document.querySelector(".quality input")

upload.addEventListener("click",()=>{file.click()})

const loadfile=(e)=>{
    const file=e.target.files[0];
    console.log(file);

    if(!file) alert("Uplaod a valid file");
    else{
        view.src=URL.createObjectURL(file);
       

        view.addEventListener("load",()=>{
            height_inp.value=view.naturalHeight;
            width_inp.value=view.naturalWidth;
            document.querySelector(".wrapper").classList.add("active")
        })

    }

}

const resize_dwn=()=>{
    const canvas=document.createElement("canvas");
    const ctx=canvas.getContext("2d");
    const a=document.createElement("a")
    const imgQuality=qualityInput.checked? 0.5 : 1.0;

    canvas.width=width_inp.value
    canvas.height=height_inp.value
    ctx.drawImage(view,0,0,canvas.width,canvas.height);
    a.href=canvas.toDataURL("image/jpeg",imgQuality)
    a.download=new Date().getTime();
    a.click();
}

dwn_btn.addEventListener("click",resize_dwn)

file.addEventListener("change",loadfile);