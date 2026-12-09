    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            const BACKEND_URL = "";
//          const BACKEND_URL = "https://your-backend-name.onrender.com";
			//const user = document.getElementById("user").value;
            const urlParams = new URLSearchParams(window.location.search);
            var userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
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
            userIdPicField.src =`http://localhost:3100/${user.idPic.path}`;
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
                setTimeout(() => {
                    getPersons();
                    //console.log('I only show once after 5 seconds!');
                }, 0);                
                
                // Calling setInterval() and passing a function that shows an alert every 5 se  //conds.
                setInterval(() => {
                console.log('I update persons every 5 mins!');
                getPersons();
                }, 300000); //50000 = 50ms
            };
            
          
                        
//            window.addEventListener("load", async () => {
//                //console.log('showPersons ');
//                alert('user.user 1 ' + user.user);
//                const userId = user.user;
//                const userPic = await getUserPic2(userId);
//                alert(' userPic ' + userPic);
//                const idPicPath = `http://localhost:3100/${userPic.path}`;
//                alert('idPicPath '+ idPicPath);
//                userIdPicField.src = idPicPath;
//                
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
             window.onload = getPersons();

            
            async function backToMainPage(e) {
                //alert("event")
                e.preventDefault();
//                userJSON = encodeURIComponent(JSON.stringify(resultData.userData));
                //window.location.href="http://localhost:3300/index.html?userData=" + userJSON; //UseTheApp

//                window.open(`http://localhost:3000/index.html?userData=${userJSON}`,`_self`);
                window.open(`http://localhost:3000/index.html`,`_self`);

            }

            async function getPersons() {
  		try {
                   //alert ('No person data. x' );
                    const response = await fetch(`${BACKEND_URL}/getPersons`,{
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

                            userJSON = encodeURIComponent(JSON.stringify(user));
                            let bgColor; 
                            if (personItemCount === 1) 
                                bgColor = "lightblue";
                            else 
                                bgColor = "";
                            html +=        
                            `<div class="form-group" style="background-color: ${bgColor}" >	                        
    			                <div class="col-md-1">
                                            <img  src=${person?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:100%;height:100%;" alt="Avatar" /> 
                                            <a href=${person?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click to enlarge
                                            </a>
			                </div>
    			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lbPersonId" size="7" value = ${person.personId}>                        
			                </div>

                                        <div class="col-md-4 ">
                                            <input   type = "label"  id="lblfirstName" size="5" value = ${person.firstName}>
                                            <input   type = "label"  id="lblMiddleName" size="5" value = ${person.middleName}>                        
                                            <input   type = "label"  id="lblLastName" size="5" value = ${person.lastName}>                        
                                            <input   type = "label"  id="lblSuffixName" size= "1" value = ${person.suffixName}> 
			                </div>
			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lblage" size="1" value = ${person.age}>
                                            <input   type = "label"  id="lblgender" size="1" value = ${person.gender}>
			                </div>

			                <div class="col-md-1 ">
                                            <input   type = "label"  id="lblbirthDate" size=4" value = ${person.birthDate}>
			                </div>
			                <div class="col-md-1 ">
                                            <input   type = "label"  id="churchRel" size=4" value = ${person.churchRel}>
			                </div>
			                <div class="col-md-1 " >
                                            <input   type = "label"  id="phoneNumber" size=10" value = ${person.phoneNumber}>
                                            <input   type = "label"  id="email" size=10" value = ${person.email}>                                                
			                </div>
			                <div class="col-md-2 " >
                                            <input   type = "label"  id="streetName" size=10" value = ${person.streetName}>
                                            <input   type = "label"  id="city" size=10" value = ${person.city}>                                                
			                </div>
<!--                        
			                <div class="col-md-1 " >
                                            <input   type = "label"  id="profession" size=10" value = ${person.profession}>
                                            <input   type = "label"  id="company" size=10" value = ${person.company}>                                                
                                            <input   type = "label"  id="company" size=10" value = ${person.dateCreated}>                                                                                                                    
			                </div> ==>
                            </div>`;
                        
                    }

                   // alert ('No person data.' + html);
                    outputDiv.innerHTML = html;
                    //alert(`Retrieved ${result.count} records successfully`);
                
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                    }                
            }
            

            function addSearchCriteria(e) {
                e.preventDefault();
                
                    const outputDiv = document.getElementById('searchCriteriaItem');
                    let html = "";
                    let suffixId = 0;
                    html += outputDiv.innerHTML;
                    alert('html 1'+ html);
                    html += 
                        `<center>
                                            <div class="col-md-offset-2 col-md-2 w3-left-align">
                                                <select class="searchCriteria" id="criteriaKey_1" name="criteriaKey" >
                                                    <option value="" ></option>                
                                                    <option value="firstName" >First Name</option>
                                                    <option value="middleName" selected>Middle Name</option>
                                                    <option value="lastName" >Last Name</option>
                                                    <option  value="birthDate" >Birth Date</option>
                                                    <option  value="age" >Age as of ToDate</option>                                                   
                                                    <option  value="personType" >Person Type</option>
                                                    <option  value="company" >Work/Company</option>
                                                    <option  value="add-brgy" >Add-Barangay</option>
                                                    <option  value="add-Street" >Add-Street</option>
                                                    <option  value="add-City" >Add-City</option>
                                                    <option  value="add-region" >Add-Region</option>
                                                    <option  value="add-Country" >Add-Country</option>
                                                </select>
                                                
                                            </div>
                                            <div class="col-md-1 w3-left-align">
                                                <select class="searchCriteriaOperator" id="criteriaOptr_1" name="criteriaOptr" >
                                                    <option value="=" selected>=</option>
                                                    <option value="<" ><</option>
                                                    <option value=">" >></option>
                                                    <option  value="<>" ><></option>
                                                    <option  value=">=" >>=</option>                                                   
                                                    <option  value="<=" ><=</option>
                                                    <option  value="like" >like</option>
                                                </select>
                                            </div>
                                            
                
                                            <div class="col-md-3 w3-left-align">
                                                <input class="searchKeyValue" type = "text"  id="searchKeyValue_1" size="15" name="searchKeyValue">                                            
                                            </div>
                                            <div class="col-md-4 w3-left-align">
                                                <input type = "button" class="crud-btn" id="btnRemoveSearchCriteria_1" onClick="removeSearchCriteria(event)" value = "Remove Criteria"/>
                                            </div>
                
                        </center>`;
                alert('html += '+ html);
//                alert('html '+ html);
                outputDiv.innerHTML = html;
                
            } 

            function removeSearchCriteria(e) {
                e.preventDefault();
                
                    const outputDiv = document.getElementById('searchCriteriaItem');
                    let html = "";
                    let suffixId = 0;
                    html = outputDiv.innerHTML;
              
                    document.querySelector('#criteriaKey_1').remove();
                    document.querySelector('#criteriaOptr_1').remove();
                    document.querySelector('#searchKeyValue_1').remove();
                    document.querySelector('#btnRemoveSearchCriteria_1').remove();
                    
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
                                    idPic: `http://localhost:3100/${userPic.path}`  //person?.files?.fileImg?.path// 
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
                    for (let i = 0; i < criteriaElements.length; i++) {
                        //const el = criteriaElements(i);
                        //if (searchString !== "") 
                        if ((criteriaElements[i].value !== "") && (criteriaOperatorElements[i].value !== "") && (criteriaKeyValue[i].value !== "") )
                        {
                            let str = criteriaElements[i].value + criteriaOperatorElements[i].value + criteriaKeyValue[i].value ;
                            if (i < criteriaElements.length - 1)
                                searchString += str + '&';
                            else
                                searchString += str;
                            alert('searchString '+ searchString);
                            
                        }
                            
                    }
//                    const searchTitle = document.getElementById("searchTitle").value;
                    if (searchString.trim() === "") { 
                        alert ("No criteria entered to search... ");
                        return false;
                        };
                        
                   // alert (`${BACKEND_URL}/search?q=${searchTitle}`);
                    const response = await fetch(`${BACKEND_URL}/search?q=${searchString}`,{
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
                                    idPic: `http://localhost:3100/${userPic.path}`  //person?.files?.fileImg?.path// 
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
            
            
            async function addPerson(e) {
	
                e.preventDefault();
                const formData = new FormData();
                //nameField.value = appUser;
                //alert('timestamp');
                //formData.append("timestamp", timestampField.value);
                //console.log ("nameField.value " + appUser);
                formData.append("name", nameField.value);
                formData.append("userId", userField.value);
                formData.append("title", titleField.value);
                //console.log ("titleField.value " + titleField.value);
                formData.append("texts", textsField.value);
                //console.log ("textsField.value " + textsField.value);
                
                //formData.append("timestamp", timestampField.value);
                //console.log ("timestampField.value " + timestampField.value);
                
                formData.append("file", fileField.files[0]);
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);
                //alert('before fetch');
                
                try
                {    
                  //  console.log (`${BACKEND_URL}/addPerson`);
                    const res = await fetch(`${BACKEND_URL}/addPersonAsync`, {
                        method: 'POST',
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
                                 //   window.reload;

                    
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
//                    alert('resultData.data.name ' + resultData.data.name + ' ' + resultData.data.userId);
                    if (resultData.success) {
                        window.location.href=`http://localhost:3300/index.html?userData=${userJSON}`;
                       // alert('resultData.data.texts= ' + resultData.data.texts);
                        //resultData.data.texts="";
                        titleField.value = "";
                        textsField.value = "";
                        fileField.files[0] = "";
                        fileImgField.files[0] = "";
                        fileVideoField.files[0] = "";

                        document.getElementById("outputPerson").textContent = resultData.message; //+   
                        
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
                        throw new Error(`Data error: ${resultData.message} `);
			}
		} //try	
                catch (err) {
                    document.getElementById("outputPerson").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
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
                
            


