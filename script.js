/*var a=alert("Welcome to my portfolio website");
var c=alert("New viewer to my website")
var b=prompt(" Please Enter Your Name");*/

const navLinks=document.querySelectorAll('header nav a');
const activePage=()=>{
    navLinks.forEach(link =>{
        link.classList.remove('active');
    });
}
navLinks.forEach((link,b) =>{
    link.addEventListener('click',() =>{
        if(!link.classList.contains('active')){
            activePage();

            link.classList.add('active');
        }
    });
});



const resumeBtns=document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn,a)=>{
    btn.addEventListener('click',()=>{
        const resumedetail=document.querySelectorAll('.resume-detail')
        resumeBtns.forEach(btn=>{
            btn.classList.remove('active');
        });
        btn.classList.add('active');

        resumedetail.forEach(detail=>{
            detail.classList.remove('active');
        });
        resumedetail[a].classList.add('active');
    });
});

