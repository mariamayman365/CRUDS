let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;


//get total
function getTotal()
{
   if(price.value !== ''){
    let result =
     (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background ='#040';
   }else{
     total.innerHTML = 0;
     total.style.background = 'rgb(184, 42, 42)';
   }
}



//create data

let datapro ;
if(localStorage.product != null){
    datapro = JSON.parse(localStorage.product)
}else{
    datapro = [];
}

 submit.onclick = function(){
    let newdata = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    

   //count
    if(mood === 'create'){
       if(newdata.count > 1){
        for(let i = 0; i<newdata.count ;i++){
            datapro.push(newdata);
        }
    }else{
        datapro.push(newdata);
    }
    }else{
        datapro[ tmp]=newdata;
        mood = 'create';
        submit.innerHTML = 'create';
        count.style.display = 'block';
    }

    

    


    //save local storage
    localStorage.setItem('product' ,          JSON.stringify(datapro));
    clearData()
    showData()
}



  //clear data 
function clearData(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
}


  //readdata

function showData(){
    getTotal()
     let table = '';
     for(let i = 0; i < datapro.length ;i++){
        table += `
        <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updatedata(${i})"id="update">update</button></td>
            <td><button onclick=" deletdata(${i})" id="delete">delete</button></td>
        </tr>
         `
     }

     document.getElementById('tbody').innerHTML = table;
     let btnDelete = document.getElementById('deleteall');
     if(datapro.length > 0){
        btnDelete.innerHTML =`
        <button onclick="deleteAll()">delete All (${datapro.length})</button>
       `
     }else{
        btnDelete.innerHTML ='';
     }
}
showData()




// delete data
function deletdata(i){

    datapro.splice(i,1);
    localStorage.product = JSON.stringify(datapro);
    showData()
}
function deleteAll(){
    localStorage.clear();
    datapro.splice(0);
    showData()
}


  //update
function updatedata(i){
        title.value = datapro[i].title;
        price.value = datapro[i].price;
        taxes.value = datapro[i].taxes;
        ads.value = datapro[i].ads;
        discount.value = datapro[i].discount;
        getTotal();
        count.style.display = 'none';
        category.value = datapro[i].category;
        submit.innerHTML ='update';
        mood='update';
        tmp= i;
        scroll({
            top:0,
            behavior:'smooth',
        })
}

//search 

let searchmood ='title';
function getsearchmood(id){
    let search = document.getElementById('search');
  if(id == 'searchtitle'){
    searchmood ='title';
    search.placeholder = 'search by title';
  }else{
    searchmood='category';
    search.placeholder = 'search by category';

  }
  search.focus()
}
function searchData(value){
    let table = '';

    for(let i = 0; i < datapro.length; i++){
        if(searchmood === 'title'){
            if(datapro[i].title.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updatedata(${i})">update</button></td>
                    <td><button onclick="deletdata(${i})">delete</button></td>
                </tr>`;
            }
        } 
        else {
            if(datapro[i].category.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updatedata(${i})">update</button></td>
                    <td><button onclick="deletdata(${i})">delete</button></td>
                </tr>`;
            }
        }
    }

    document.getElementById('tbody').innerHTML = table;
}
