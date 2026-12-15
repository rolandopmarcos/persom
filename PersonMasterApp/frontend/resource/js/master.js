    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            //const BACKEND_URL = "";
//          const  BACKEND_URL = "https://persom-bmtg.onrender.com";
          const  BACKEND_URL = "https://personapp-zd4n.onrender.com";
			//const user = document.getElementById("user").value;
            //replace the color values with any you like
            /*
             * 
             * Lightblue - #e3f2fd
             * Lightgreen = #c8e6c9
             * Lightyellow = #fff9c4
             * Lightcoral = #ffebee
             * Lightpurple = #f3e5f5
             */
            const urlParams = new URLSearchParams(window.location.search);
            var userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
            
            const personJSON = urlParams.get('personData');
            const person = JSON.parse(decodeURIComponent(personJSON));
            
//            alert ("appUser = user.user; " + user.user);
           // alert (' userJSON personit ' + userJSON);
            let appUser = user.user;
            //let appUser = ""; //urlParams.get('userData'); //|| "rolando";

//                const STORAGE_KEY = "PASS_USERDATA";
//                const storedData = sessionStorage.getItem(STORAGE_KEY);
//                if (storedData) {
//                 alert ("appUser 0");
//                    let user = JSON.parse(storedData).login;
//                    appUser = user.user;
//                    alert ("appUser 1");
//                } else {
//                 alert ("appUser 2");
//             }

           
            //alert(appUser..keys());            
            //user detail
            const idField = document.getElementById("id");				
            //const timestampField = document.getElementById("timestamp");
            const nameField = document.getElementById("name");
            const userField = document.getElementById("userId");
            const textsField = document.getElementById("texts");
            const titleField = document.getElementById("title");
            const timestampField = document.getElementById("timestamp");
            const userIdPicField = document.getElementById("userIdPic");
            nameField.value = user.name;
            userField.value = user.user;
            //userIdPicField.src = 'http://localhost:3100/uploads/' + user.idPic.filename;
//            userIdPicField.src =`http://192.168.1.148:3100/${user.idPic.path}`;

            userIdPicField.src =`https://usetheapp.onrender.com/${user.idPic.path}`;
            //localhost:3300/uploads/1790737395270-catpic.jpg  ../uploads/1790737395270-catpic.jpg
          // alert('user.idPic.path '+ location.pathname + ' ' + user.idPic.path + ' ' + userIdPicField.src);
            
            const personDateField = document.getElementById("dateCreated");
            
            
            //var nameField.value = appUser;
            
            const outputPersonsField = document.getElementById("outputPersons");
            const outputPersonField = document.getElementById("outputPerson");
            const btnaddPersonField = document.getElementById("btnAddPerson");

            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");

            const idpicField = document.getElementById("idpic");
            const idVideoField = document.getElementById("idVideo");
                    


//change event file field
            
            const showPersons = () => {
               // alert ('No person data. y' );
               // setTimeout(() => {
                    getPersons();
                    //getPersonMemberIDs();
//            document.addEventListener('DOMContentLoaded', () => {
//                const items = document.querySelectorAll('.list-item');
//                const items2 = items;
                
                //hoghlight first record
               // alert (items.length);
//                if (items.length > 0) {
//                    items[0].style.backgroundColor = '#c8e6c9';
//
//                }
                //click to change the selection
//                items.forEach(item => {
//                    item.addEventListener('click', () => {
//                        items2.forEach(el => {
//                            alert('el.style.backgroundColor');
//                            //el.classList.remove('selected');
//                            el.style.backgroundColor = '';
//                        });
//                        //item.classList.add('selected');
//                        item.style.backgroundColor = '#c8e6c9';
//                    });
//                });
            

                    


 
                    //console.log('I only show once after 5 seconds!');
               // }, 0);                
                
                // Calling setInterval() and passing a function that shows an alert every 5 se  //conds.
//                setInterval(() => {
//                console.log('I update persons every 5 mins!');
//                getPersons();
//                }, 300000); //50000 = 50ms
            };
            
//            window.addEventListener("load", async () => {
//              //  alert('user.user 1 ' + user.user);          
//            });

                
                
//            outputPersonsField.addEventListener("click", async (e) => {
//                //console.log('showPersons ');
//                //alert('check');
//                if (e.target.classList.contains('list-item')) {
//                    //remove from all
//                    outputPersonsField.querySelectorAll('list-item').forEach(el => el.classList.remove('selected'));
//                    //add to clicked
//                    e.target.classList.add('selected');
//                    }
//                }
//                
//            );
                
//            async function getUserPic2(v_userId) {
//  		try {
//                    alert (`${BACKEND_URL}/getUserPic12/${v_userId}`);
//                    const response = await fetch(`${BACKEND_URL}/getUserPic/${v_userId}`,{
//                        method: 'GET',
//                        headers: { 'Content-Type': 'application/json' }
//                            });
////console.log('response ' + `${BACKEND_URL}/getUserPic/${userId.trim()}`);
//                    const result = response.json();
//                    alert ('result.success ' + result.success);
//                    if (result.success)
//                        {
//                            const fileImg = result.user.files?.fileImg || null;
//                            return fileImg;    
////                            if (fileImg) {
////                           console.log('fileImg.path ' );
////                           console.log('fileImg.path 1' + fileImg.path);
////                                
////                                return fileImg;}
////                            else {
////                            throw new Error(`Data error: ${result.message} `); 
////                             return null ;}
//                        }
//                        else return false;
//                    } catch (err) {
//                    console.error("Load error:", err);
//                    //alert("Error reading file: " + err.message);
//                }                
//            }
//                   
//
//            });
             window.onload = showPersons();
             
            
            async function backToMainPage(e) {
                //alert("event")
                e.preventDefault();
//                userJSON = encodeURIComponent(JSON.stringify(resultData.userData));
                //window.location.href="http://localhost:3300/index.html?userData=" + userJSON; //UseTheApp

//                window.open(`http://localhost:3000/index.html?userData=${userJSON}`,`_self`);
//                window.open(`http://192.168.1.148:3002/index.html?userData=${userJSON}`,`_self`);
//alert('https://personlogin.onrender.com');
                window.open(`https://rolandopmarcos.github.io/personApp/index.html?userData=${userJSON}`,`_self`);

               //https://personapp-zd4n.onrender.com

            }

            async function openPerson(e) {
               //     e.preventDefault();            
                
                //alert("event");
                const selectedPerson = e.currentTarget;
                const pid = selectedPerson.getAttribute("data-pid");
               // alert ('pid '+ pid);
//                    const selectedItem = document.querySelector('.list-item.selected');
//                    if (selectedItem) {
//                        const personId = selectedItem.dataset.pid;
//                    }
//                    else
//                    {
//                        alert ('No item selected.');
//                        return false;
//                    };
                const personData = await findPerson(pid);
                
             //   alert ('personData '+ personData.personId);
//                    const personData = {
//                                    personId: post.id,
//                                    name: post.name,
//                                    userId: post.userId,
//                                    title:  post.title,
//                                    vidSrc: post?.files?.fileVideo?.path,
//                                    timestamp: post.timestamp,
//                                    dateCreated: post.dateCreated,
//                                    currentAppUser: `${appUser}`,                                    
//                                    texts: post.texts,
//                                    idPic: `http://localhost:3100/${userPic.path}`  //post?.files?.fileImg?.path// 
//                                };
                    //console.log('personData ' + personData.idPic);    
                const personJSON = encodeURIComponent(JSON.stringify(personData));
                    //const user = JSON.parse(decodeURIComponent(userJSON));
                    //personJSON = encodeURIComponent(JSON.stringify(user));
                    
//                document.location.href=`http://192.168.1.148:3200/viewPerson.html?userData=${userJSON}&personData=${personJSON}`;
                document.location.href=` https://personapp-zd4n.onrender.com/viewPerson.html?userData=${userJSON}&personData=${personJSON}`;

                
            }
           

            function getSelectedPerson(e) {
                const btn = e.currentTarget;
                    const pid = btn.getAttribute("data-pid");

                var newUrl = new URL(window.location);
                const personData = {
                    personId: pid
//                    name: name,
                };
                const personJSON = encodeURIComponent(JSON.stringify(personData));
             //   alert(' postJSON ' + postJSON);
                newUrl.searchParams.set("personData", personJSON);

                window.open(newUrl.toString(),'_self');
            }

            let selectedItem = null;
            let i=0;
            
            async function getPersons() {
  		try {
                   //alert ('No person data. x' );
                    const response = await fetch(`${BACKEND_URL}/getPersons`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();
                    // Render updated data in a table
                    let outputDiv = document.getElementById('outputPersons');
                    //outputDiv = "";
                   // alert(`<h3>${result.success}:  ${result.count}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    let html = "";
                    
                //    alert ('currentAppUser: {appUser}' + appUser   );
                    let personItemCount = 0;
                    let bgColor = ""; 
                    let itemClassName = 'list-item';
                    for (const key in result.data) {
                            
                            
                            if (personItemCount >= 15 )
                                break;
                            else {
                                
                    //            let bgColor = ""; 
                                if (personItemCount !== 0) 
                                {bgColor = ""; //style="background-color: ${bgColor}"
                                //itemClassName = 'list-item';
                                }
                                else  
                                { bgColor = "#c8e6c9";
                                //  itemClassName = 'list-item-selected';
                              };
//                                console.log('personItemCount : ' + personItemCount + ' bgColor '+ bgColor);
                                
                            };
                        
                            const person = result.data[key]; 
                             //alert(person.userId);
                            itemClassName = 'list-item';
                            userJSON = encodeURIComponent(JSON.stringify(user));
                            html +=   
                            
                            `<div  class="form-group   list-item"  id="list-item${personItemCount}" tabindex="0" onDblClick="openPerson(event)" style="border:2px solid #c0c0c0;"
                                                                data-pid = ${person.personId}
                                                                >                                
    			                <div class="col-md-1">
                                            <img  src=${person?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:100%;height:100%;" alt="Avatar" /> 
<!--
                                            <a href=${person?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click to enlarge
                                            </a>
                        -->
			                </div>
    			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lbPersonId" size="5" value = ${person.personId}>                        
			                </div>

                                        <div class="col-md-5 ">
                                            <input   type = "label"  id="lblfirstName" size="7" value = ${person.firstName}>
                                            <input   type = "label"  id="lblMiddleName" size="7" value = ${person.middleName}>                        
                                            <input   type = "label"  id="lblLastName" size="7" value = ${person.lastName}>                        
                                            <input   type = "label"  id="lblSuffixName" size= "1" value = ${person.suffixName}> 
			                </div>
			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lblage" size="1" value = ${person.age}>
			                </div>

			                <div class="col-md-2">
                                            <input   type = "label"  id="lblbirthDate" size="10" value = ${person.birthDate}>
			                </div>
			                <div class="col-md-2 " >
                                            <input   type = "label"  id="phoneNumber" size="14" value = ${person.phoneNumber}>
                        
                                            <input   type = "hidden"  id="personType" size="1" value = ${person.personType}>
                        
			                </div>
                                       
                            </div>`;
//alert('personItemCount '+ personItemCount);   
                //const items2 = items;
//                    outputDiv.innerHTML = html;    
//                    
//                        clearListItems();
//                        const item = document.getElementById(`#list-item${personItemCount}`);
//                    alert(' item ' + item);
//                    item.addEventListener('click', async () => { 
////                const clearItems = document.querySelectorAll('.list-item');
////                    clearItems.forEach(el => 
////                                //el.classList.remove('selected'));
////                         //   alert('selected ' + el.classList[index] + ' ' + (el.classList[index] === 'selected')); 
////                            el.style.backgroundColor = '');
//                        
//                            
//alert('item.style.backgroundColor ' + this.style.backgroundColor + ' class ' + item.classList);
//                            if (this.style.backgroundColor) 
//                            {//selectedItem = item; 
////                              item.classList.remove('list-item-selected');
////                              item = selectedItem;
//                          }
//                            else 
//                            {
//                            this.style.backgroundColor = '#c8e6c9';
//                            item.classList.add('list-item-selected');
//                            alert('item.style.backgroundColor after ' + this.style.backgroundColor + ' class ' + item.classList);
//                        //selectedItem = item; 
//                        }
//                            //el.classList.add('list-item');
//                            //itemClassName = 'list-item';
//                            console.log('classList ' + item.classList + ' ' +  + this.style.backgroundColor );    
//                            //selectedItem_prev = el;
////                            outputDiv.innerHTML = html;
//                            
//                            
//                        });

                        
//                  console.log('list-item' + personItemCount + ' ' + itemClassName + ' ' + personItemCount); 
//                    //document.querySelector('.list-item').addEventListener('click', async () => {\
//                    
//                    const item = await outputDiv.addEventListener('click', async () => { 
//                        let selectedItem_prev = item;
//                        const items = document.querySelectorAll('.list-item-selected');
//                  console.log('items selected ' + items.length + ' ' + person.personId); 
//                        
//                        items.forEach(el => {
//                            //el.classList.remove('selected');
////                            if (el.style.backgroundColor) 
////                                selectedItem = this;
//                            el.style.backgroundColor = '';
//                            el.classList.remove('list-item-selected');
//                            el.classList.add('list-item');
//                            //itemClassName = 'list-item';
//                            console.log('classList ' + el.classList + ' ' + person.personId + ' ' + el.style.backgroundColor + ' ' + el.classList);    
//                            //selectedItem_prev = el;
//                            outputDiv.innerHTML = html;
//                            
//                            
//                        });
//console.log('items selected x ' + items.length + ' reset ' + person.personId);                        
//                        //selectedItem_prev.style.backgroundColor = '';
//                        //this.style.background-color = '#c8e6c9';
//                        selectedItem = this;
//                        itemClassName = 'list-item-selected';
//                        
//                        outputDiv.innerHTML = html;
//                        
//                        //this.classList.toggle('selected'); // += '.selected';
//                        
//                    });
//
                    
                        
                    //console.log('list-item-2 ' + personItemCount + ' ' + bgColor); 
                                               
                    ++personItemCount; 
                    }
                   // alert ('No person data.' + html);
                    outputDiv.innerHTML = html;
//                    //alert(`Retrieved ${result.count} records successfully`);
                    const items = document.querySelectorAll('.list-item');
                    
                    items.forEach(item => {
                        const el = item.addEventListener('click', async () => { 
                            clearListItems();
//alert('item.style.backgroundColor ' + item.style.backgroundColor + ' class ' + item.classList);
                            if (item.style.backgroundColor) 
                            {selectedItem = item; 
//                              item.classList.remove('list-item-selected');
//                              item = selectedItem;
                          }
                            else 
                            {
                            item.style.backgroundColor = '#c8e6c9';
                            item.classList.add('list-item-selected');
  //                          alert('item.style.backgroundColor after ' + item.style.backgroundColor + ' class ' + item.classList + ' ' + item.dataset.pid);
                        //selectedItem = item; 
                        }
                            //el.classList.add('list-item');
                            //itemClassName = 'list-item';
                            //console.log('classList ' + item.classList + ' ' +  + item.style.backgroundColor );    
                            //selectedItem_prev = el;
//                            outputDiv.innerHTML = html;
                            
                            
                        });
//                        this.classList.add('list-item-selected');
//                        selectedItem = this;
                    });    

                    
//                        const el = item.addEventListener('click', async () => { 
//alert('item.style.backgroundColor ' + item.style.backgroundColor + ' class ' + item.classList);
//                            if (item.style.backgroundColor) 
//                            {//selectedItem = item; 
////                              item.classList.remove('list-item-selected');
////                              item = selectedItem;
//                          }
//                            else 
//                            {
//                            item.style.backgroundColor = '#c8e6c9';
//                            item.classList.add('list-item-selected');
//                            alert('item.style.backgroundColor after ' + item.style.backgroundColor + ' class ' + item.classList);
//                        //selectedItem = item; 
//                        }
//                            //el.classList.add('list-item');
//                            //itemClassName = 'list-item';
//                            console.log('classList ' + item.classList + ' ' +  + item.style.backgroundColor );    
//                            //selectedItem_prev = el;
////                            outputDiv.innerHTML = html;
//                            
//                            
//                        });
////                        this.classList.add('list-item-selected');
////                        selectedItem = this;
//                    });    
                    
//                    items.forEach(el => {
//                            console.log('el.style.backgroundColor ' + el.style.backgroundColor + ' ' + items.length);
//                            document.querySelector('.list-item').addEventListener('click', async () => {
//                                //alert('clicked ' + personItemCount );
//                                const items = document.querySelectorAll('.list-item');
//                    //            console.log('items length ' + items.length ); 
//                                items.forEach((el, index) => {
//                                    console.log('items length ' + index ); 
//                                    el.style.backgroundColor = '';
//                                });
//                                this.classList.add('selected');
//                        //this.style.backgroundColor = '#c8e6c9';
//                            });
//                    });
//                    ();

                    //setupListPersonItems();
                    

                    
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                    }                
            }

            function setupListPersonItems() {
                const items = document.querySelectorAll('.list-item');
              //  alert('items.lenmght '+ items.length);
                items.forEach(item => {
                    console.log('item.style.backgroundColor ' + ++i + ' ' + item.style.backgroundColor + ' ' + items.length);
                        item.addEventListener('click',  () => { 
                            const items = document.querySelectorAll('.list-item');
                            items.forEach(el => 
                                //el.classList.remove('selected'));
                         //   alert('selected ' + el.classList[index] + ' ' + (el.classList[index] === 'selected')); 
                            el.style.backgroundColor = '');
                            //this.style.backgroundColor = '#c8e6c9';  
                            //electedItem = this; //selectedItem.dataset.id
                            //
                            
                        });
                        
                            //this.classList += ('.selected');
                            //alert('this.classList ' + this.classList);
                            
                                //  alert (' selectedItem '+ selectedItem.dataset.id);
                });        
            }

            function clearListItems() {
                const clearItems = document.querySelectorAll('.list-item-selected');
                    clearItems.forEach(el => {
                           el.classList.remove('list-item-selected');
                         //   alert('selected ' + el.classList[index] + ' ' + (el.classList[index] === 'selected')); 
                            el.style.backgroundColor = '';}
                        );
                            
            }

            function addSearchCriteria(e) {
                e.preventDefault();
                const critElArray = document.querySelectorAll('.searchCriteria');
                const itemCurrentCount = critElArray.length;
                //alert(' itemCurrentCount ' + itemCurrentCount);
                const container = document.getElementById('searchCriteriaItem');
                const newField = document.createElement('center');
               // const critField = document.getElementById(`criteriaKey_${itemCurrentCount}`);
                
                //newField.className = "searchCriteria";
//                newField.tabIndex = "0";
//                newField.style = "border:2px solid #c0c0c0";
//                let searchKeyValueField = 

                
                html = 
//                        `<center>
                        `                    <div class="col-md-offset-2 col-md-2 w3-left-align">
                                                <select class="searchCriteria" id="criteriaKey_${itemCurrentCount}" name="criteriaKey" >
                                                    <option value="" ></option>                
                                                    <option  value="birthDate" >Birth Date</option>
                                                    <option  value="age" >Age as of ToDate</option>
                                                    <option  value="personType" >Person Type</option>
                                                </select>
                                                
                                            </div>
                                            <div class="col-md-1 w3-left-align">
                                                <select class="searchCriteriaOperator" id="criteriaOptr_${itemCurrentCount}" name="criteriaOptr" >
                                                    <option value="=" selected>=</option>
                                                    <option value="<" ><</option>
                                                    <option value=">" >></option>
                                                    <option  value="<>" ><></option>
                                                    <option  value=">=" >>=</option>                                                   
                                                    <option  value="<=" ><=</option>
                
                                                </select>
                                            </div>
                                            
                                            <div class="col-md-3 w3-left-align">
                                                <input class="searchKeyValue" type = "text"  id="searchKeyValue_${itemCurrentCount}" size="15" name="searchKeyValue_${itemCurrentCount}">                                            
                                            </div>
                                            <div class="col-md-4 w3-left-align">
                                                <input type = "button" class="crud-btn" id="btnRemoveSearchCriteria_${itemCurrentCount}" onClick="removeSearchCriteria(${itemCurrentCount})" value = "Remove Criteria"/>
                                            </div>`;
                
//                        </center>`;
                //alert('html += '+ html);
//                alert('html '+ html);
                newField.innerHTML = html;
                container.appendChild(newField);
                
            } 

            function removeSearchCriteria(itemCount) {
                
                    //e.preventDefault();
                
//                    const outputDiv = document.getElementById('searchCriteriaItem');
//                    let html = "";
//                    let suffixId = 0;
//                    html = outputDiv.innerHTML;
              
                    document.querySelector(`#criteriaKey_${itemCount}`).remove();
                    document.querySelector(`#criteriaOptr_${itemCount}`).remove();
                    document.querySelector(`#searchKeyValue_${itemCount}`).remove();
                    document.querySelector(`#btnRemoveSearchCriteria_${itemCount}`).remove();
                    
//                outputDiv.innerHTML = html;
                
            } 
           
            async function searchPersons(e) {
  		try {
                    e.preventDefault();
                    const searchTitle = document.getElementById("criteriaKey").value;
                    if (searchTitle.trim() === "") { 
                        alert ("No title texts entered to search... ");
                        //return false;
                        };
                        
                   // alert (`${BACKEND_URL}/search?q=${searchTitle}`);
                    const response = await fetch(`${BACKEND_URL}/search?q=${searchTitle}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();
                    // Render updated data in a table
                    const outputDiv = document.getElementById('outputPersons');
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    let html = "";

                    //alert ('currentAppUser: {appUser}' + appUser   );
                    let personItemCount = 0;
                    for (const key in result.data) {
                        
                            if (personItemCount >= 15 )
                                break;
                            else {
                                //console.log('personItemCount : ' + personItemCount);
                                personItemCount++;
                            };
                        
                            const person = result.data[key]; 
                             //alert(person.userId);
                            const userPic = await getUserPic(person.userId);

                            // console.log('await ' + ' ' + person.id + ' ' + await getUserPic(person.userId)); 
                            //console.log(' USER ' + userPic.path);
                            //   alert(userPic);
                         
//                    const response2 = await fetch(`${BACKEND_URL}/getUserPic/${person.userId.trim()}`,{
//                        method: 'GET',
//                        headers: { 'Content-Type': 'application/json' }
//                            });
//
//                    const result2 = await response2.json();
//                    //alert ('result.success ' + result.success);
//                    if (result2.success)
//                        {
//                            const fileImg = result2.user.files[0]?.fileImg || null;
////                           console.log('fileImg.path ' );
////                           console.log('fileImg.path 1' + fileImg.path);
//                           
//                            if (!fileImg) //return fileImg;
//                            {
//                                const userPic = fileImg.path;
//                            }
//                        }
//                        else {
//                            throw new Error(`Data error: ${result2.message} `); 
//                             //return null ;}                         
//                             const userPic = null;}
                         
                         
                            const personData = {
                                    personId: person.id,
                                    name: person.name,
                                    userId: person.userId,
                                    title:  person.title,
                                    vidSrc: person?.files?.fileVideo?.path,
                                    timestamp: person.timestamp,
                                    dateCreated: person.dateCreated,
                                    currentAppUser: `${appUser}`,                                    
                                    texts: person.texts,
                                    idPic: `https://usetheapp.onrender.com/${userPic.path}`  //person?.files?.fileImg?.path// 
                                };
                            const personJSON = encodeURIComponent(JSON.stringify(personData));
                            //const user = JSON.parse(decodeURIComponent(userJSON));
                             userJSON = encodeURIComponent(JSON.stringify(user));
                                
                            
//                            alert(`test`);
//                            alert(`${person.files}` );
                            html += 
             	                        
                            `<div class="form-group" >	                        
    
			                <div class="col-md-3">
                                            <input class="form-control"  id="dateCreated" 
                                            name="dateCreated" type="text" 
                                            value=${person.dateCreated} readonly>
                        
			                </div>
			                <div class="col-md-2" align-left>
                                            <img  src=${personData.idPic} style="width:80%;height:25%;" alt="Avatar">                        
			                </div>

			                <div class="col-md-2" align-left>
                                            <input class="form-control"  id="name" 
                                            name="name" type="text" 
                                            value=${person.name} readonly> <br>
			                </div>
                        

			                <div class="col-md-3">                        
                                            <textarea class="form-control"  id="texts" 
                                                name="texts" rows="" cols="25" 
                                                readonly  >${person.texts}
                                            </textarea>                        
                                            <label id="title" name = "title" size="30">Title: ${person.title} 
                                            </label> <br>
                                                <a href="showPersons.html?userData=${userJSON}&personData=${personJSON}",
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'",
                                                    onmouseup="this.text='Change view(Click)'",
                                                    onmousedown="this.text='You cliked me'">
                                                    Click to play Video
                                                </a> 
                        
			                </div>

			                <div class="col-md-2">
                                            <img  src=${person?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:80%;height:25%;" alt="Avatar"/> 
                                            <a href=${person?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click to enlarge
                                            </a>
                                        </div>
                                        
                            </div>`;
//                                        <div class="col-md-2">
//                                                <a href="showPersons.html?userData=${userJSON}&personData=${personJSON}",
//                                                    onmouseover="this.style.color='red'",
//                                                    onmouseleave="this.style.color='blue'",
//                                                    onmouseup="this.text='Change view(Click)'",
//                                                    onmousedown="this.text='You cliked me'">
//                                                    Click to play Video
//                                                </a>
//			                </div>

                        
//<!-- <a href="showPersons.html?personId=${person?.id}&personBy=${person?.name}&title=${person?.title}&vidSrc=${person?.files?.fileVideo?.path}&timestamp=${person?.timestamp}&user=${appUser}"-->

/*                        
                                            <div >
                                                <video id="idVideo" width= "90%" height= "75"                                                 
                                                    controls personer=${person?.files?.fileVideo?.path} || null preload="metadata">
                                                    <source src=${person?.files?.fileVideo?.path} || null id="vidSrc" type="video/mp4">
                                                        Your browser does not support video                        
                                                </video> 
                                            </div>
*/                                            

                        
                    }
                    
                    outputDiv.innerHTML = html;
                    //alert(`Retrieved ${result.count} records successfully`);
                    
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }
            
            async function searchByCriteria(e) {
  		try {
                    e.preventDefault();
                    const criteriaElements = document.querySelectorAll('.searchCriteria');
                    const criteriaOperatorElements = document.querySelectorAll('.searchCriteriaOperator');
                    const criteriaKeyValue = document.querySelectorAll('.searchKeyValue');
                    
//                    criteriaElements.forEach((el, index) => {
//                        let query = el.value + ' 1 ' + ' 2 ' + document.getElementById('criteriaOptr').value + ' 3 '  + document.getElementById('searchKeyValue').value ;
//                        alert('query '+ query);
//                    });
                    let searchString = "";
                    let criteria = "";
                    let str = [];
                    let filledCriteria = false;
                    let j = 0;
                    for (let i = 0; i <= criteriaElements.length - 1; i++) {
                        //const el = criteriaElements(i);
                        //if (searchString !== "") 
                       
                        console.log("criteriaElements[i].value  " + i + ' ' + criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value);
                        
                        if ((criteriaElements[i].value.trim() !== "") && 
                            (criteriaOperatorElements[i].value.trim() !== "") && 
                            (criteriaKeyValue[i].value.trim() !== "") ) 
                                {filledCriteria = true;
                                console.log("true " + criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value);
                            
                                }   
                        else
                        {
                           filledCriteria = false;
                            console.log("false " + criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value);                           
                       }
                        if (filledCriteria)
                        {
                            //str = criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value ;
//                            alert('(i !== criteriaElements.lengt - 1) ' + 
//                             (i !== criteriaElements.length - 1) + ' i ' + i + ' length ' + (criteriaElements.length - 1));
//                                    if ((criteriaElements[i+1].value.trim() !== "") && 
//                                    (criteriaOperatorElements[i+1].value.trim() !== "") && 
//                                    (criteriaKeyValue[i+1].value.trim() !== ""))

                            
//                            if (i <= criteriaElements.length - 1) {
//                                    if (i !== criteriaElements.length - 1) {
//                                        str[i] = criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value;
//                                    }
//                                    else
                                    str[j] = criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value ;
                       //             alert(' str[j] ' + str[j] + ' ' + criteriaElements[i].value + ' ' + criteriaOperatorElements[i].value + ' ' + criteriaKeyValue[i].value);
                                    ++j;
//                            }
  //                          searchString += str;    
                               //alert('str '+ str); 
                            
                            
 //                           alert('searchString '+ searchString);
                            
                            filledCriteria = false; 
                        }
                        //else filledCriteria = false;
                            
                    }
//alert(' str.length ' + str.length);
                    for (let j = 0; j <= str.length - 1; j++) {
                        if (j !== str.length -1)
                            searchString += str[j] + "&";
                        else 
                            searchString += str[j];
                        //alert('searchString ' + searchString);
                        
                    }

                    
//                    const searchTitle = document.getElementById("searchTitle").value;
                    if (searchString.trim() === "") { 
                       // alert ("No criteria entered to search... ");
                        return false;
                        };
                    //searchString = 'firstName=elisa';    
                    //alert (`${BACKEND_URL}/search?${searchString}`);
                    const response = await fetch(`${BACKEND_URL}/search?${searchString}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();
                    // Render updated data in a table
                    let outputDiv = document.getElementById('outputPersons');
                    //outputDiv = "";
                   // alert(`<h3>${result.message}:  ${result.count} </h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    let html = "";

                    //alert ('currentAppUser: {appUser}' + appUser   );
                    let personItemCount = 0;
                    let bgColor = ""; 
                    
                    for (const key in result.data) {
                         //   console.log(' result.data ' + result.data.personId);
                            if (personItemCount >= 15 )
                                break;
                            else {
                                if (personItemCount !== 0) 
                                {bgColor = ""; //style="background-color: ${bgColor}"
                                }
                                else  
                                { bgColor = "#c8e6c9";
                              };
                                
                            };
                         
//                            if (personItemCount >= 15 )
//                                break;
//                            else {
//                                //console.log('personItemCount : ' + personItemCount);
//                                personItemCount++;
//                            };

//                            if (personItemCount >= 15 )
//                                break;
//                            else {
//                                
//                    //            let bgColor = ""; 
//                                if (personItemCount !== 0) 
//                                {bgColor = ""; }//style="background-color: ${bgColor}"
//                                else  
//                                { bgColor = "#c8e6c9";};
//                                
//                                
//                            };
                        //console.log('personItemCount 1: ' + personItemCount + ' bgColor '+ bgColor);
                        
                            const person = result.data[key]; 
                             //alert(person.userId);
                            //const userPic = await getUserPic(person.personId);

                            const personData = {
                                    personId: person.personId,
                                    name: person.name,
                                    userId: person.userId,
                                    title:  person.title,
                                    vidSrc: person?.files?.fileVideo?.path,
                                    timestamp: person.timestamp,
                                    dateCreated: person.dateCreated,
                                    currentAppUser: `${appUser}`,                                    
                                    texts: person.texts,
                                    idPic: person?.files?.fileImg?.path  //`http://localhost:3100/${userPic.path}`  //person?.files?.fileImg?.path// 
                                };
                            const personJSON = encodeURIComponent(JSON.stringify(personData));
                            //const user = JSON.parse(decodeURIComponent(userJSON));
                             userJSON = encodeURIComponent(JSON.stringify(user));
                                
                            
                           // alert(`test`);
//                            alert(`${person.files}` );
                            html +=        
                            `<div  class="form-group  list-item" id="list-item${personItemCount}" tabindex="0" onDblClick="openPerson(event)" style="border:2px solid #c0c0c0;"
                                                                data-pid = ${person.personId} 
                                                                />                                
    			                <div class="col-md-1">
                                            <img  src=${person?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:100%;height:100%;" alt="Avatar" /> 
<!--
                                            <a href=${person?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click to enlarge
                                            </a>
                        -->
			                </div>
    			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lbPersonId" size="5" value = ${person.personId}>                        
			                </div>

                                        <div class="col-md-5 ">
                                            <input   type = "label"  id="lblfirstName" size="7" value = ${person.firstName}>
                                            <input   type = "label"  id="lblMiddleName" size="7" value = ${person.middleName}>                        
                                            <input   type = "label"  id="lblLastName" size="7" value = ${person.lastName}>                        
                                            <input   type = "label"  id="lblSuffixName" size= "1" value = ${person.suffixName}> 
			                </div>
			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lblage" size="1" value = ${person.age}>
			                </div>

			                <div class="col-md-2">
                                            <input   type = "label"  id="lblbirthDate" size="10" value = ${person.birthDate}>
                                            
			                </div>
			                <div class="col-md-2" >
                                            <input   type = "label"  id="phoneNumber" size="10" value = ${person.phoneNumber}>
                                            <input   type = "hidden"  id="personType" size="1" value = ${person.personType}>
                                            
                        
			                </div>
                                       
                            </div>`;
                            ++personItemCount; 
//                                        <div class="col-md-2">
//                                                <a href="showPersons.html?userData=${userJSON}&personData=${personJSON}",
//                                                    onmouseover="this.style.color='red'",
//                                                    onmouseleave="this.style.color='blue'",
//                                                    onmouseup="this.text='Change view(Click)'",
//                                                    onmousedown="this.text='You cliked me'">
//                                                    Click to play Video
//                                                </a>
//			                </div>

                        
//<!-- <a href="showPersons.html?personId=${person?.id}&personBy=${person?.name}&title=${person?.title}&vidSrc=${person?.files?.fileVideo?.path}&timestamp=${person?.timestamp}&user=${appUser}"-->

/*                        
                                            <div >
                                                <video id="idVideo" width= "90%" height= "75"                                                 
                                                    controls personer=${person?.files?.fileVideo?.path} || null preload="metadata">
                                                    <source src=${person?.files?.fileVideo?.path} || null id="vidSrc" type="video/mp4">
                                                        Your browser does not support video                        
                                                </video> 
                                            </div>
*/                                            
            
                        
                    }
                    
                    outputDiv.innerHTML = html;
                    //alert ('outputDiv.innerHTML ' + outputDiv.innerHTML);
                    //alert(`Retrieved ${result.count} records successfully`);
                    const items = document.querySelectorAll('.list-item');
                    
                    items.forEach(item => {
                        const el = item.addEventListener('click', async () => { 
                            clearListItems();
                            if (item.style.backgroundColor) 
                            {selectedItem = item; 
                          }
                            else 
                            {
                            item.style.backgroundColor = '#c8e6c9';
                            item.classList.add('list-item-selected');
                        }
                            
                            
                        });
                    });    

                    
//                    const item = outputDiv.addEventListener('click', async () => { 
//                    
//                        const items = document.querySelectorAll('.list-item');
//                        items.forEach(el => {
//                            //el.classList.remove('selected');
//                            el.style.backgroundColor = '';
//                            
//                        });
//                        
//                    });
                    
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }
            
            
            async function addPerson(e) {
	
                e.preventDefault();
                document.location.href=`https://personapp-zd4n.onrender.com/addPerson.html?userData=${userJSON}`; //`http://localhost:3100/addPerson.html?userData=${userJSON}`;
//                const formData = new FormData();
//                formData.append("name", nameField.value);
//                formData.append("userId", userField.value);
//                formData.append("title", titleField.value);
//                formData.append("texts", textsField.value);
//                
//                formData.append("file", fileField.files[0]);
//                formData.append("fileImg", fileImgField.files[0]);
//                formData.append("fileVideo", fileVideoField.files[0]);
//                try
//                {    
//                    const res = await fetch(`${BACKEND_URL}/addPersonAsync`, {
//                        method: 'POST',
//                        body: formData //if sending text/data + files
//                       
//                        //body: JSON.stringify(userData) //if sending only text/data no files
//                    });
//                    const resultData =  await res.json(); 
//                    if (resultData.success) {
//                        window.location.href=`http://localhost:3300/index.html?userData=${userJSON}`;
//                        titleField.value = "";
//                        textsField.value = "";
//                        fileField.files[0] = "";
//                        fileImgField.files[0] = "";
//                        fileVideoField.files[0] = "";
//
//                        document.getElementById("outputPerson").textContent = resultData.message; //+   
//                        
//                    }			
//                    else {
//                        throw new Error(`Data error: ${resultData.message} `);
//			}
//		} //try	
//                catch (err) {
//                    document.getElementById("outputPerson").textContent = "Error: " + err + " " ;
//				}
            }
            
            async function getUserPic(v_userId) {
  		try {
                  //  alert (`${BACKEND_URL}/getUserPic2/${v_userId.trim()}`);
                    const response = await fetch(`${BACKEND_URL}/getUserPic/${v_userId}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });
//console.log('response ' + `${BACKEND_URL}/getUserPic/${userId.trim()}`);
                    const result = await response.json();
                   // alert ('result.success ' + result.success);
                    if (result.success)
                        {
                            const fileImg = result.user.files?.fileImg || null;
                            return fileImg;    
//                            if (fileImg) {
//                           console.log('fileImg.path ' );
//                           console.log('fileImg.path 1' + fileImg.path);
//                                
//                                return fileImg;}
//                            else {
//                            throw new Error(`Data error: ${result.message} `); 
//                             return null ;}
                        }
                        else return false;
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }

            async function getPersonPic(v_personId) {
  		try {
                  //  alert (`${BACKEND_URL}/getUserPic2/${v_userId.trim()}`);
                    const response = await fetch(`${BACKEND_URL}/getUserPic/${v_userId}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });
//console.log('response ' + `${BACKEND_URL}/getUserPic/${userId.trim()}`);
                    const result = await response.json();
                   // alert ('result.success ' + result.success);
                    if (result.success)
                        {
                            const fileImg = result.user.files?.fileImg || null;
                            return fileImg;    
//                            if (fileImg) {
//                           console.log('fileImg.path ' );
//                           console.log('fileImg.path 1' + fileImg.path);
//                                
//                                return fileImg;}
//                            else {
//                            throw new Error(`Data error: ${result.message} `); 
//                             return null ;}
                        }
                        else return false;
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }

            async function findPerson(personId) {
		try {
                  //  alert('findPerson(personId) ' + personId); 
                //get from query string
                //personId = person.personId.trim();
                 //alert('findPerson(personId) 2 ' + personId); 
                //idPic = person.idPic.path;
            //    console.log(`personId  ${BACKEND_URL}/${personId}`);
                //const res = await fetch(`${BACKEND_URL}/${personId}`);
                
                    const res = await fetch(`${BACKEND_URL}/${personId}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });
                    
              //  alert('res ' ); 
                const result =  await res.json();
                  //  alert('result ' + result.success); 
                    if (result.success) {
                        //alert(result.personData.personId + ' ' + result.personData.personType +  ' ' + result.personData.firstName);
                        return result.personData;
//                        const loadRec = await loadRecordToForm(data); //savedRecord from sent back;
//                        const setReadOnlyRec = await setReadOnlyToForm(data);
					}
                    else {
                        //alert('success ' + false);
                        return false;
//                        const resetFormRecord = await resetFormRec(); 
                        throw new Error(`Data : ${result.message} `);
			}
                } //try	
                catch (err) {
                    console.error("Load error:", err);
                    //document.getElementById("result").textContent = err  ;
				}
                }
                

function dblClick(){ 
                    //document.location.href='http://localhost:3000/';
                    //alert('#btnNew');
                    //get personId from PersonData
                    //setupListPersonItems();
                            const items = document.querySelectorAll('.list-item');
                            items.forEach(el => { console.log('items.forEach ' + el.style.backgroundColor + ' c ' + items.length);
                                if (el.style.backgroundColor !== '') 
                                {selectedItem = this; console.log('items.forEach 2 ' + selectedItem.dataset.pid);
                                    return;}
                                }
                            );
                    
                    //const selectedItem = document.querySelector('.list-item');
                    //alert ('selectedItem ' + selectedItem);
                    if (selectedItem) {
                        const personId = selectedItem.dataset.pid;
                        //alert ('personId ' + personId);
                        if (!personId) {
                        alert ('Double-click to open/view person info. Not yet available.');
                        return false;
                        }
                    }
                    else
                    {
                        alert ('No item selected.');
                        return false;
                    };
                    const personData = findPerson(personId);
//                    const personData = {
//                                    personId: post.id,
//                                    name: post.name,
//                                    userId: post.userId,
//                                    title:  post.title,
//                                    vidSrc: post?.files?.fileVideo?.path,
//                                    timestamp: post.timestamp,
//                                    dateCreated: post.dateCreated,
//                                    currentAppUser: `${appUser}`,                                    
//                                    texts: post.texts,
//                                    idPic: `http://localhost:3100/${userPic.path}`  //post?.files?.fileImg?.path// 
//                                };
               //     console.log('personData ' + personData.idPic);    
                    const personJSON = encodeURIComponent(JSON.stringify(personData));
                    //const user = JSON.parse(decodeURIComponent(userJSON));
                    //personJSON = encodeURIComponent(JSON.stringify(user));
                    
                    document.location.href=`https://personapp-zd4n.onrender.com/viewPerson.html?userData=${userJSON}&personData=${personJSON}`;
                    };

$(function() {
        $('#btnRefresh').on('click', 
		function(){ 
                    //document.location.href='http://localhost:3000/';
                    //alert('#btnNew');
                    document.location.href=`https://personapp-zd4n.onrender.com/index.html?userData=${userJSON}`;
                    });
        });            

           
$(function() {
        $('#btnNew').on('click', 
		function(){ 
                    //document.location.href='http://localhost:3000/';
                    //alert('#btnNew');
                    document.location.href=`https://personapp-zd4n.onrender.com/addPerson.html?userData=${userJSON}`;
                    });
        });            
$(function() {
        $('#btnOpen').on('click', 
		async function(e){
                    e.preventDefault();
                    //document.location.href='http://localhost:3000/';
                    //alert('#btnNew');
                    //get personId from PersonData
                    //setupListPersonItems();  
                    const items = document.querySelectorAll('.list-item-selected');
                    //alert(items.length );
                    items.forEach((el, index) => { 
                                //el.classList.remove('selected'));
                             //+ ' ' + (el.classList[index] === 'selected')); 
                            const classLists = el.classList;
                            let selectedItem_true = false;
                            //console.log('el[index] ' + index + ' ' + el.classList + ' ' + el.style.backgroundColor );
                            classLists.forEach((elClass, index) => { 
                                //console.log('elClass[index] ' + index + ' ' + elClass);
                                if (elClass === 'list-item-selected' ) 
                                
                                { selectedItem_true = true; 
                                  //console.log('selectedItem_true ' + selectedItem_true);
                                  
                                  return true;
                                }
                            });
                            if (selectedItem_true) 
                            {selectedItem = el;
                                return selectedItem;
                            }
                            

                        }
                            
                            //el.style.backgroundColor = '';
//                            if (el.classList[index] === '.list-item-selected' ) 
//                                { selectedItem = el; 
//                                  console.log('items.forEach 2 ' + selectedItem.dataset.pid);
//                                  return;
//                                }
//                                else 
//                                    console.log('items.forEach 20 ' + selectedItem.dataset.pid);
//                            }
                    );
                            
                            
                                
                            
//                            console.log('items.length ' + items.length);
//                            for (let i=0; i <= items.length - 1; i++)
//                            {
//                                const el = items[i]; 
//                                console.log('items.forEach ' + el.dataset.pid + el.style.backgroundColor + ' c ' + items.length);
//                                if (el.style.backgroundColor !==  '' ) 
//                                {selectedItem = el; 
//                                    console.log('items.forEach 2 ' + selectedItem.dataset.pid);
//                                    break;}
//                            }
//                             console.log('items.length 2* ' + items.length);   
                            //}
//                            items.forEach(el => { console.log('items.forEach ' + el.style.backgroundColor + ' c ' + items.length);
//                                if (el.style.backgroundColor !== '') 
//                                {selectedItem = this; console.log('items.forEach 2 ' + selectedItem.dataset.pid);
//                                    return;}
//                                }
//                            );
                    
                    //const selectedItem = document.querySelector('.list-item');
//                    alert ('selectedItem ' + selectedItem);
                    let personId = "";
                    if (!selectedItem) {
                        alert ('No item selected.');
                        return false;
                    }
                    else
                    {
                        personId = selectedItem.dataset.pid;
                        //alert ('personId ' + personId);
                        if (!personId) {
                        alert ('Double-click to open/view person info. Not yet available.');
                        return false;
                        }
                        
                    };
                    //alert ('personId 2 ' + personId);
                    const personData = await findPerson(personId);
//                    const personData = {
//                                    personId: post.id,
//                                    name: post.name,
//                                    userId: post.userId,
//                                    title:  post.title,
//                                    vidSrc: post?.files?.fileVideo?.path,
//                                    timestamp: post.timestamp,
//                                    dateCreated: post.dateCreated,
//                                    currentAppUser: `${appUser}`,                                    
//                                    texts: post.texts,
//                                    idPic: `http://localhost:3100/${userPic.path}`  //post?.files?.fileImg?.path// 
//                                };
                    //alert('personData ' + personData.personId + ' ' + personData.firstName);    
                    const personJSON = encodeURIComponent(JSON.stringify(personData));
                    //const user = JSON.parse(decodeURIComponent(userJSON));
                    //personJSON = encodeURIComponent(JSON.stringify(user));
                    
                    document.location.href=`https://personapp-zd4n.onrender.com/viewPerson.html?userData=${userJSON}&personData=${personJSON}`;
                    
                });
        }); 
        
        

$(function() {
        $('#b_info').on('click', 
		function(){ 
                 //   alert('frontend/findUser.html');
//                    document.location.href='frontend/findUser.html';
                    var event = 'view';
                    validateLogin(event);

//                    document.location.href='http://localhost:3100/viewMyAccount.html?userData=${userJSON}'; //'http://localhost:3100/viewMyAccount.html';
//                    document.location.href='http://localhost:3100/findUser.html';
                    
                    });
        });


$(function() {
        $('#b_primary').on('click', 
		function(){ 
           // alert('button clicked 3100');
                    document.location.href='https://usetheapp.onrender.com/createNewAccount.html';
                    });
        });   