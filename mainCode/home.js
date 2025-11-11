const mainAccNo=1234567891011;
const mainPin="1234";
const transactionData=[];

// function to get input values
function getInputValueNumber(id){
    const inputField=document.getElementById(id);
    const inputFieldValue=inputField.value;
    const inputFieldValueNumber=parseInt(inputFieldValue);
    return inputFieldValueNumber;
}

document.getElementById('addMoneyBtn')
.addEventListener('click' ,function(e){
    e.preventDefault();
    const accNo=parseInt(document.getElementById('accId').value);
    const amount=getInputValueNumber('amountId');
    const pin=document.getElementById('pinId').value;
    const mainBalance=document.getElementById('defaultBalance');
    if(accNo.length<11){
        alert('Account number should be 11 digit');
        return;
    }
    if(accNo!==mainAccNo){
        alert("Account number doesn't match");
        return;
    }
    if(pin!==mainPin){
        alert("Wrong Pin!");
        return;
    }
    if(pin===mainPin && accNo===mainAccNo){
        mainBalance.innerText=parseInt(mainBalance.innerText)+amount;
    }

    const data={
        name:"Add Money",
        date:new Date().toLocaleTimeString()
    }
    transactionData.push(data);
    
})


// Display trigger and div design

document.getElementById('cashOutDiv')
.addEventListener('click', function(){
    // document.getElementById('addMoneyForm').style.display='none';
    // document.getElementById('cashOutForm').style.display='block';
    displayTrigger('cashOutForm');

    //Adding backgroundCOlor & border color
    // const transactions=document.getElementsByClassName('transactionDiv');
    // for(const transaction of transactions){
    //     transaction.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');
    //     transaction.classList.add('border-gray-300')
    // }
    // document.getElementById('cashOutDiv').classList.remove('border-gray-300')
    // document.getElementById('cashOutDiv').classList.add('border-[#0874f2]','bg-[#0874f20d]')
    borderBg('cashOutDiv')

    
}) 
document.getElementById('addMoneyDiv')
.addEventListener('click', function(){
    // document.getElementById('cashOutForm').style.display='none';
    // document.getElementById('addMoneyForm').style.display='block';
    displayTrigger('addMoneyForm')

    //Adding backgroundCOlor & border color
    // const transactions=document.getElementsByClassName('transactionDiv');
    // for(const transaction of transactions){
    //     transaction.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');
    //     transaction.classList.add('border-gray-300')
    // }
    // document.getElementById('addMoneyDiv').classList.remove('border-gray-300')
    // document.getElementById('addMoneyDiv').classList.add('border-[#0874f2]','bg-[#0874f20d]')
    borderBg('addMoneyDiv')
    
})
document.getElementById('transactionInfoDiv')
.addEventListener('click', function(){

    displayTrigger('mainTransactionForm')
    borderBg('transactionInfoDiv')

    const transactionContainer=document.getElementById('transaction-container');
    transactionContainer.innerText="";

    for (const data of transactionData){
        const div=document.createElement('div');
        div.innerHTML=`
            <div class="flex justify-between items-center my-5">
            <div class="flex gap-3 items-center m-3">
            <div class="p-3 rounded-full bg-[#f4f5f7]"><img src="./assets/wallet1.png" alt=""></div>
            <div>
                <h1>${data.name}</h1>
            <p>${data.date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
        `
        transactionContainer.appendChild(div);
    }

    
    
})

document.getElementById('paybillDiv')
.addEventListener('click',function(){
    displayTrigger('paybillForm');
    borderBg('paybillDiv');
})



//Display trigger with reusable
function displayTrigger(id){
    const trs=document.getElementsByClassName('transactionForm')
    for(const tr of trs){
        tr.style.display='none';
    }
    document.getElementById(id).style.display="block";
}

//add Background color & border of transactions with reusability
function borderBg(id){
    const transactions=document.getElementsByClassName('transactionDiv');
    for(const transaction of transactions){
        transaction.classList.remove('border-[#0874f2]','bg-[#0874f20d]');
        transaction.classList.add('border-gray-300');
    }

    document.getElementById(id).classList.remove('border-gray-300');
    document.getElementById(id).classList.add('border-[#0874f2]','bg-[#0874f20d]')
}