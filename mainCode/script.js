
document.getElementById('logInBtn')
.addEventListener("click", function(e){
    e.preventDefault();
    const mobileNo=123456789;
    const pinNum=1234;
    const getNum=document.getElementById('numberId').value;
    const getPin=document.getElementById('pinId').value;
    const intNum=parseInt(getNum);
    const intPin=parseInt(getPin);
    if(intNum===mobileNo && intPin===pinNum){
        window.location.href='./home.html';
    }
    else{
        alert("Invalid credentials");
    }
    
})