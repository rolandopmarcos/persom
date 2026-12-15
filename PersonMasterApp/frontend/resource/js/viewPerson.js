            
    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
          //            const BACKEND_URL = "";
          const BACKEND_URL = "https://personapp-zd4n.onrender.com"; //"https://persom-bmtg.onrender.com";
			//const user = document.getElementById("user").value;
            //user detail
            const urlParams = new URLSearchParams(window.location.search);

            const personJSON = urlParams.get('personData');
            const person = JSON.parse(decodeURIComponent(personJSON));
            
            
            const userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
            
           
            let appUser =  user.user; //'rolando';

            const userIdField = document.getElementById("userId");				
            userIdField.value = appUser;
            
            const userIdPicField = document.getElementById("userIdPic");
            userIdPicField.src =`https://usetheapp.onrender.com/${user.idPic.path}`;
            //  https://userapp-abbe.onrender.com
            const nameField = document.getElementById("name");
            nameField.value = user.name;
            
            const personIdField = document.getElementById("personId");
            personIdField.value = person.personId;
            const typeField = document.getElementById("personType");
            typeField.value = person.personType;
            
            const emailField = document.getElementById("email");
            emailField.value = person.email;
            
            const firstNameField = document.getElementById("firstName");
            firstNameField.value = person.firstName;
            const middleNameField = document.getElementById("middleName");
            middleNameField.value = person.middleName;
            
            const lastNameField = document.getElementById("lastName");
            lastNameField.value = person.lastName;

            const suffixNameField = document.getElementById("suffixName");
            suffixNameField.value = person.suffixName;
            
            const ageField = document.getElementById("age");
            ageField.value = person.age;
            
            const genderField = document.getElementById("gender");
            genderField.value = person.gender;
            
            const civilStatField = document.getElementById("civilStat");
            civilStatField.value = person.civilStat;
            
            //alert('person.birthDate ' + person.birthDate);
            const birthDateField = document.getElementById("birthDate");
            birthDateField.value = person.birthDate;
            
            const placeOfBirthField = document.getElementById("placeOfBirth");
            placeOfBirthField.value = person.placeOfBirth;
            
            const citizenshipField = document.getElementById("citizenship");
            citizenshipField.value = person.citizenship;

            const yearsOfResidencyField = document.getElementById("yearsOfResidency");
            yearsOfResidencyField.value = person.yearsOfResidency; 
            
            const personalWebSiteField = document.getElementById("personalWebSite");
            personalWebSiteField.value = person.personalWebSite;
            

            //contact detail
            const phoneNumberField = document.getElementById("phoneNumber");
            phoneNumberField.value = person.phoneNumber;
            
            const homePhoneNumberField = document.getElementById("homePhoneNumber");
            homePhoneNumberField.value = person.homePhoneNumber;
            
            const remarkField = document.getElementById("remark");
            remarkField.value = person.remark;
            
            //address detail
            const houseNumberField = document.getElementById("houseNumber");
            houseNumberField.value = person.houseNumber;
            
            const bldgNumberField = document.getElementById("bldgNumber");
            bldgNumberField.value = person.bldgNumber;
            
            const brgyNumberField = document.getElementById("brgyNumber");
            brgyNumberField.value = person.brgyNumberField;
            
            const streetNumberField = document.getElementById("streetNumber");
            streetNumberField.value = person.streetNumber;
            
            const streetNameField = document.getElementById("streetName");
            streetNameField.value = person.streetName;
            
            const regionField = document.getElementById("region");
            regionField.value = person.region;
            
            const cityField = document.getElementById("city");
            cityField.value = person.city;
            
            const countryField = document.getElementById("country");
            countryField.value = person.country;
            
            
            
            //company detail
            const professionField = document.getElementById("profession");
            professionField.value = person.profession;
            
            const companyField = document.getElementById("company");
            companyField.value = person.company;
            
            const companyPhoneField = document.getElementById("companyPhone");
            companyPhoneField.value = person.companyPhone;
            const companyPlaceField = document.getElementById("companyPlace");
            companyPlaceField.value = person.companyPlace;
            
            const churchRelField = document.getElementById("churchRel");
            churchRelField.value = person.churchRel;
            
            const companyWebSiteField = document.getElementById("companyWebSite");
            companyWebSiteField.value = person.companyWebSite;
            
            
            const outputPersonFoundField = document.getElementById("outputPersonFound");
            const btnfetchPersonField = document.getElementById("btnFetchPerson");
            const btnDeletePersonField = document.getElementById("btnDeletePerson");
            const btnAddPersonField = document.getElementById("btnAddPerson");
            const btnEditPersonField = document.getElementById("btnEditPerson");
            const btnSavePersonField = document.getElementById("btnSavePerson");
            
      //      const requestField = document.getElementById("s_request");
            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");

            const idpicField = document.getElementById("idpic");
            const idVideoField = document.getElementById("idVideo");
            
            //data creation
            const createdByField = document.getElementById("createdBy");
            const dateCreatedField = document.getElementById("dateCreated");
            const timestampField = document.getElementById("timestamp");
            
            
            //change event file field
            fileField.addEventListener('change', function() {
                
               if (this.files.length > 0) {
                  fileNameField.value = this.files[0].name; 
               } 
               else {
                  fileNameField.value = ''; 
               }
            });
            //change event fileImg field
            fileImgField.addEventListener('change', function() {
//alert('fileImgField ', fileImgNameField.value + ' ' + this.files[0].name);
               if (this.files.length > 0) {
                  //alert('this.files[0].name ');
                  //alert('this.files[0].name ', this.files[0].fieldname);  
                  fileImgNameField.value = this.files[0].name; 
               } 
               else {
                  fileImgNameField.value = ''; 
               }
            });
            //change event fileVideo field
            fileVideoField.addEventListener('change', function() {
               if (this.files.length > 0) {

//                                fileImgNameField.value = data.files.fileImg.originalname;
//                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;

           //       alert('fileVideoNameField.value this.files[0].name ' + this.files[0].name );
           // alert('this.files.fileVideo[0].path ' + this.files[0].fileVideo.path);                  
           
           
                  fileVideoNameField.value = this.files[0].name; 
                  
//                  alert('fileVideoNameField.value ' + fileVideoNameField.value );
//                  alert('this.files[0].name ' + this.files[0].name); 

//                  idVideoField.src = document.getElementById("existing-fileVideo-path").value; //data.files.fileImg.path;
//                  alert('idVideoField.src ' + idVideoField.src );
//                  alert('existing-fileVideo-path ' + document.getElementById("existing-fileVideo-path").value); 
//
//            
//                  idVideoField.load;
//                  idVideoField.onload = () => alert('video loaded.');
//                  idVideoField.onerror = () => alert('err. ' + idVideoField.src);

                  //idVideoFile.
               } 
               else {
                  fileVideoNameField.value = ''; 
               }
            });
            
 
            window.onload = function(){
                findData();
                getPersonMemberIDs();
                
                
                idVideoField.src = fileVideoNameField.value;
                idpicField.src = fileImgNameField.value;
            };

            async function backToMainPage(e) {
                e.preventDefault();
//                window.open(`http://localhost:3300/index.html?userData=${userJSON}`,`_self`);http://localhost:3100/index.html
                window.open(`https://personapp-zd4n.onrender.com/index.html?userData=${userJSON}`,`_self`);
                
            }


            async function findData() {
		try {
                //get from query string
                let personId = person.personId.trim();
                //idPic = person.idPic.path;
            //    console.log(`personId  ${BACKEND_URL}/${personId}`);
                const res = await fetch(`${BACKEND_URL}/${personId}`);
                
                const data =  await res.json();

                    if (data.success) {
                        const loadRec = await loadRecordToForm(data); //savedRecord from sent back;
                        const setReadOnlyRec = await setReadOnlyToForm(data);
					}
                    else {
                        const resetFormRecord = await resetFormRec(); 
                        throw new Error(`Data : ${data.message} `);
			}
                } //try	
                catch (err) {
                    document.getElementById("result").textContent = err  ;
				}
                }
            
            async function findPerson() {
		try {
                //get from query string
                let personId = person.personId.trim();
                //idPic = person.idPic.path;
            //    console.log(`personId  ${BACKEND_URL}/${personId}`);
                const res = await fetch(`${BACKEND_URL}/${personId}`);
                
                const data =  await res.json();

                    if (data.success) {
                        return data;
//                        const loadRec = await loadRecordToForm(data); //savedRecord from sent back;
//                        const setReadOnlyRec = await setReadOnlyToForm(data);
					}
                    else {
                        return false;
//                        const resetFormRecord = await resetFormRec(); 
                        throw new Error(`Data : ${data.message} `);
			}
                } //try	
                catch (err) {
                    document.getElementById("result").textContent = err  ;
				}
                }
                
            let itemSuffix = 0;
            function addMembershipId(e) {
                e.preventDefault();
                const idElArray = document.querySelectorAll('.list-item');
                const itemCurrentCount = idElArray.length;
               // alert(' itemCurrentCount ' + itemCurrentCount);
                const container = document.getElementById('outputPersonMemberIDs');
                const newField = document.createElement('div');
                newField.className = "list-item";
                newField.tabIndex = "0";
                newField.style = "border:2px solid #c0c0c0";
                    html = 
                        `<div class="row w3-margin-left">
                                            Org/Group (*): <br><input   type = "text"  id="orgGroup${itemCurrentCount}" size="15" value = "">                        
                                                           <select id="status${itemCurrentCount}" name="status${itemCurrentCount}" >
                                                                    <option value="A" selected>Active</option>
                                                                    <option value="IN" >Inactive</option>
                                                                    <option value="L" >Lost</option>
                                                                    <option value="C" >Cancelled</option>
                                                                    <option value="T" >Temporary</option>
                                                           </select> 

                                            Description (*): <br><input   type = "text"  id="texts${itemCurrentCount}" size="15" value = ""> <br>                       
                                            Member Id (*): <br><input   type = "text"  id="memberId${itemCurrentCount}" size="15" value = ""> <br>                       
                                            Date Issue (*): <br><input   type = "date"  id="dateIssue${itemCurrentCount}" size="15" value = ""> <br>                       
                                            Date Expire :  <br><input   type = "date"  id="dateExpire${itemCurrentCount}" size="15" value = ""> <br>                       
                        </div>`;

//                                    html = 
//                        `<div  class="list-item" tabindex="0" style="border:2px solid #c0c0c0;"
//                                                                data-orgGroup = orgGroupField
//                                                                data-texts = textsField
//                                                                data-memberId = memberIdField                                                                
//                                                                data-dateIssue = dateIssueField
//                                                                data-dateExpire = dateExpireField
//                                                                >      
//                                      <div class="row w3-margin-left">
//                                            Org/Group (*): <br><input   type = "text"  id="orgGroup${itemSuffix}" size="15" value = ""> <br>                       
//                                            Description (*): <br><input   type = "text"  id="texts${itemSuffix}" size="15" value = ""> <br>                       
//                                            Member Id (*): <br><input   type = "text"  id="memberId${itemSuffix}" size="15" value = ""> <br>                       
//                                            Date Issue (*): <br><input   type = "date"  id="dateIssue${itemSuffix}" size="15" value = ""> <br>                       
//                                            Date Expire :  <br><input   type = "date"  id="dateExpire${itemSuffix}" size="15" value = ""> <br>                       
//                                    </div>
//                        </div>`;

                newField.innerHTML = html;
                container.appendChild(newField);
//                    const outputDiv = document.getElementById('outputPersonMemberIDs');
//                    let html = "";
//                    
//                    html += outputDiv.innerHTML;
//                    //alert('html 1'+ html);
//                    html += 
//                        `<div  class="list-item" tabindex="0" style="border:2px solid #c0c0c0;"
//                                                                data-orgGroup = orgGroupField
//                                                                data-texts = textsField
//                                                                data-memberId = memberIdField                                                                
//                                                                data-dateIssue = dateIssueField
//                                                                data-dateExpire = dateExpireField
//                                                                >      
//                                      <div class="row w3-margin-left">
//                                            Org/Group (*): <br><input   type = "text"  id="orgGroup${itemSuffix}" size="15" value = ""> <br>                       
//                                            Description (*): <br><input   type = "text"  id="texts${itemSuffix}" size="15" value = ""> <br>                       
//                                            Member Id (*): <br><input   type = "text"  id="memberId${itemSuffix}" size="15" value = ""> <br>                       
//                                            Date Issue (*): <br><input   type = "date"  id="dateIssue${itemSuffix}" size="15" value = ""> <br>                       
//                                            Date Expire :  <br><input   type = "date"  id="dateExpire${itemSuffix}" size="15" value = ""> <br>                       
//                                    </div>
//                        </div>`;
                    //itemSuffix++;
                //alert('html += '+ html);
//                alert('html '+ html);
                 console.log('html ' + html);
//                outputDiv.innerHTML = html;
                
            } 
                

            
            async function resetFormRec() {
                        idpicField.src = '';
                        idVideoField.src = '';
                        typeField.value = '';
                        personIdField.value = '';
        		emailField.value = '';
        		firstNameField.value = '';
        		middleNameField.value = '';
                        lastNameField.value = '';
                        suffixNameField.value = '';
                        ageField.value = '';
                        genderField.value = '';
                        birthDateField.value = '';
                        placeOfBirthField.value = '';
                        personalWebSiteField.value = '';
                        churchRelField.value = '';

                        //contact
                        phoneNumberField.value = '';
                        homePhoneNumberField.value = '';
                        remarkField.value = '';
                        
                
                        //address
                        houseNumberField.value = '';
                        bldgNumberField.value = '';
                        brgyNumberField.value = '';
                        streetNumberField.value = '';
                        streetNameField.value = '';
                        regionField.value = '';
                        
                        cityField.value = '';
                        countryField.value = '';

                        //company detail
                        professionField.value = '';
                        companyField.value = '';
                        companyPhoneField.value = '';
                        companyPlaceField.value = '';
                        companyWebSiteField.value = '';
                        
                        civilStatField.value = '';
                        citizenshipField.value = '';                        
                        yearsOfResidencyField.value = '';
                        
                        //createdByField.value = '';
                       // dateCreatedField.value = '';
                        
                        
                        //loadRecordToForm(data);
                        document.getElementById("file-display").innerHTML = "";
                        document.getElementById("existing-file-name").value =  "";
                        document.getElementById("existing-file-path").value =  "";
                        document.getElementById("existing-file-original").value =  "";
                        document.getElementById("existing-file-url").value =  "";
                        fileNameField.value = "";
                        
                        document.getElementById("fileImg-display").innerHTML = "";
                        document.getElementById("existing-fileImg-name").value =  "";
                        document.getElementById("existing-fileImg-path").value =  "";
                        document.getElementById("existing-fileImg-original").value =  "";
                        document.getElementById("existing-fileImg-url").value =  "";
                        fileImgNameField.value = "";
                        
                        document.getElementById("fileVideo-display").innerHTML = "";
                        document.getElementById("existing-fileVideo-name").value =  "";
                        document.getElementById("existing-fileVideo-path").value =  "";
                        document.getElementById("existing-fileVideo-original").value =  "";
                        document.getElementById("existing-fileVideo-url").value =  "";
                        fileVideoNameField.value = "";
                
            }
            async function editData(e) {
                //const typeField = document.getElementById("userType");
                e.preventDefault();
                typeField.readonly = false; 
                personIdField.readonly = false; 
                
                emailField.readonly = false; 
            
                firstNameField.readonly = false; 
                middleNameField.readonly = false; 
                lastNameField.readonly = false; 
                suffixNameField.readonly = false; 
                ageField.readonly = false; 
                genderField.readonly = false; 
                
                birthDateField.readonly = false; 
                placeOfBirthField.readonly = false; 
                personalWebSiteField.readonly = false; 
                //contact detail
                phoneNumberField.readonly = false; 
                homePhoneNumberField.readonly = false; 
                remarkField.readonly = false; 
            
                //address detail
                houseNumberField.readonly = false; 
                bldgNumberField.readonly = false; 
                brgyNumberField.readonly = false; 
                streetNumberField.readonly = false; 
                streetNameField.readonly = false; 
                regionField.readonly = false; 
                
                cityField.readonly = false; 
                countryField.readonly = false; 
            
                //company detail
                professionField.readonly = false; 
                companyField.readonly = false; 
                companyPhoneField.readonly = false; 
                companyPlaceField.readonly = false; 
                churchRelField.readonly = false; 
                companyWebSiteField.readonly = false; 
            
                fileField.readonly = false; 
                fileNameField.readonly = false; 
                fileImgField.readonly = false; 
                fileImgNameField.readonly = false; 
                fileVideoField.readonly = false; 
                fileVideoNameField.readonly = false; 
                idpicField.readonly = false; 
                idVideoField.readonly = false; 
            
                //data creation
                createdByField.readonly = false; 
                dateCreatedField.readonly = false; 
                timestampField.readonly = false; 

                civilStatField.readonly = false; 
                citizenshipField.readonly = false; 
                yearsOfResidencyField.readonly = false; 
                
                
            }
            async function loadRecordToForm(data) {
                typeField.value = data.personData.personType;
                personIdField.value = data.personData.personId;
                
                
		emailField.value = data.personData.email;
		firstNameField.value = data.personData.firstName;
		middleNameField.value = data.personData.middleName;
                lastNameField.value = data.personData.lastName;
                suffixNameField.value = data.personData.suffixName;
                ageField.value = data.personData.age;
                genderField.value = data.personData.gender;
                
                birthDateField.value = data.personData.birthDate;
                placeOfBirthField.value = data.personData.placeOfBirth; 
                churchRelField.value = data.personData.churchRel;
                personalWebSiteField.value = data.personData.personalWebSite;
                //contact
                phoneNumberField.value = data.personData.phoneNumber;
                remarkField.value = data.personData.remark;
                homePhoneNumberField.value = data.personData.homePhoneNumber;

                
                
                //address
                houseNumberField.value = data.personData.houseNumber;
                bldgNumberField.value = data.personData.bldgNumber;
                brgyNumberField.value = data.personData.brgyNumber;
                streetNumberField.value = data.personData.streetNumber;
                streetNameField.value = data.personData.streetName;
                regionField.value = data.personData.region;
                cityField.value = data.personData.city;
                countryField.value = data.personData.country;

                //company detail
                professionField.value = data.personData.profession;
                companyField.value = data.personData.company;
                companyPhoneField.value = data.personData.companyPhone;
                companyPlaceField.value = data.personData.companyPlace;
                companyWebSiteField.value = data.personData.companyWebSite;
                
                //data creation
                createdByField.value = data.personData.createdBy;
                dateCreatedField.value = data.personData.dateCreated;
                timestampField.value = data.personData.timestamp;

//added from initial
                civilStatField.value = data.personData.civilStat;
                citizenshipField.value = data.personData.citizenship;
                yearsOfResidencyField.value = data.personData.yearsOfResidency;
                
                //getPersonMemberIDs();

                
                if (data.files.file){
                    //show the filename (looks exactly like selected file)
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-file-name").value =  data.files.file.filename;
                    document.getElementById("existing-file-path").value =  data.files.file.path;
                    document.getElementById("existing-file-original").value =  data.files.file.originalname;
                    document.getElementById("existing-file-url").value =  data.files.file.url;
                    fileNameField.value = data.files.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
//        console.log('data.files.fileImg.filename ' + data.files.file.filename);
//        console.log('data.files.fileImg.path ' + data.files.file.path);
//        console.log('data.files.fileImg.originalname ' + data.files.file.originalname);
//        console.log('data.files.fileImg.url ' + data.files.file.url);
            
            
                if (data.files.fileImg){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileImg-display").innerHTML = 
//                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileImg-name").value =  data.files.fileImg.filename;
                    document.getElementById("existing-fileImg-path").value =  data.files.fileImg.path;
                    document.getElementById("existing-fileImg-original").value =  data.files.fileImg.originalname;
                     //alert('1fileImgNameField.value ', fileImgNameField.value);
                     //alert('1data.files.fileImg.path ');
                     //alert('1data.files.fileImg.path 2 ', data.files.fileImg.path);
                    fileImgNameField.value = data.files.fileImg.originalname;
                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField.src ');
//                    alert('idpicField.src ', idpicField.src );
//                    alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                    //idpicField.onerror = () => alert('err. 1 ' + idpicField.src);
                    //alert('idpicField.load() ' + idpicField.load);
                    



            
                    //alert(' idpicField.value ' + idpicField.value + ' ' + idpicField.src);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                
                if (data.files.fileVideo){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileVideo-name").value =  data.files.fileVideo.filename;
                    document.getElementById("existing-fileVideo-path").value =  data.files.fileVideo.path;
                    document.getElementById("existing-fileVideo-original").value =  data.files.fileVideo.originalname;
                    fileVideoNameField.value = data.files.fileVideo.originalname;

                    idVideoField.src = document.getElementById("existing-fileVideo-path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
                    //idVideoField.onerror = () => alert('err 2. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                

            }
            async function setReadOnlyToForm(data) {
             //   alert(' data.personData.user ' + data.personData.personId);
                personIdField.readonly = true;
                typeField.readonly = true;
		        emailField.readonly = true;
		        firstNameField.readonly = true;
		        middleNameField.readonly = true;
                lastNameField.readonly = true;
                suffixNameField.readonly = true;
                ageField.readonly = true;
                genderField.readonly = true;
                birthDateField.readonly = true;
                placeOfBirthField.readonly = true;
                churchRelField.readonly = true;
                personalWebSiteField.readonly = true;
                //contact
                phoneNumberField.readonly = true;
                homePhoneNumberField.readonly = true;
                remarkField.readonly = true;
                
                
                //address
                houseNumberField.readonly = true;
                bldgNumberField.readonly = true;
                brgyNumberField.readonly = true;
                streetNumberField.readonly = true;
                streetNameField.readonly = true;
                regionField.readonly = true;
                cityField.readonly = true;
                
                countryField.readonly = true;

                //company detail
                professionField.readonly = true;
                companyField.readonly = true;
                companyPhoneField.readonly = true;
                companyPlaceField.readonly = true;
                companyWebSiteField.readonly = true;
                
                //data creation
                createdByField.readonly = true;
                dateCreatedField.readonly = true;

                civilStatField.readonly = true;
                citizenshipField.readonly = true;
                yearsOfResidencyField.readonly = true;

                
                if (data.files.file){
                    //show the filename (looks exactly like selected file)
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-file-name").value =  data.files.file.filename;
                    document.getElementById("existing-file-path").value =  data.files.file.path;
                    document.getElementById("existing-file-original").value =  data.files.file.originalname;
                    document.getElementById("existing-file-url").value =  data.files.file.url;
                    fileNameField.value = data.files.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
            
                if (data.files.fileImg){
                    //show the filename (looks exactly like selected file)
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileImg-name").value =  data.files.fileImg.filename;
                    document.getElementById("existing-fileImg-path").value =  data.files.fileImg.path;
                    document.getElementById("existing-fileImg-original").value =  data.files.fileImg.originalname;
                    fileImgNameField.value = data.files.fileImg.originalname;
                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                }
                else {
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                
                
                if (data.files.fileVideo){
                    //show the filename (looks exactly like selected file)
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileVideo-name").value =  data.files.fileVideo.filename;
                    document.getElementById("existing-fileVideo-path").value =  data.files.fileVideo.path;
                    document.getElementById("existing-fileVideo-original").value =  data.files.fileVideo.originalname;
                    fileVideoNameField.value = data.files.fileVideo.originalname;

                    idVideoField.src = document.getElementById("existing-fileVideo-path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                

            }
            async function saveData(e) {
	
                e.preventDefault();
                                                
                const formData = new FormData;
                formData.append("personType", typeField.value);
 
                formData.append("personId", personIdField.value); //validate required
                if (validators.required(personIdField.value) !== true ) {
                    alert('PersonIdField ' + validators.required(personIdField.value));
                    return false;
                }
                
                //perssonal
                formData.append("firstName", firstNameField.value); //validate required
                if (validators.required(firstNameField.value) !== true ) {
                    alert('FirstNameField ' + validators.required(firstNameField.value));
                    return false;
                }
                
                formData.append("middleName", middleNameField.value);
                if (validators.required(middleNameField.value) !== true ) {
                    alert('MiddleNameField ' + validators.required(middleNameField.value));
                    return false;
                }
                
                formData.append("lastName", lastNameField.value);
                if (validators.required(lastNameField.value) !== true ) {
                    alert('LastNameField ' + validators.required(lastNameField.value));
                    return false;
                }
                
                formData.append("suffixName", suffixNameField.value);
                formData.append("age", ageField.value);
                formData.append("gender", genderField.value);
//                formData.append("civilStat", civilStatField.value);
//                formData.append("citizenship", citizenshipField.value);
//                formData.append("yearsOfResidency", yearsOfResidencyField.value);
                
                if (validators.required(genderField.value) !== true ) {
                    alert('genderField ' + validators.required(genderField.value));
                    return false;
                }
                
                formData.append("civilStat", civilStatField.value);
                if (validators.required(civilStatField.value) !== true ) {
                    alert('civilStatField ' + validators.required(civilStatField.value));
                    return false;
                }

                formData.append("birthDate", birthDateField.value);
                if (validators.required(birthDateField.value) !== true ) {
                    alert('BirthDateField ' + validators.required(birthDateField.value));
                    return false;
                }
                
                formData.append("placeOfBirth", placeOfBirthField.value);

                formData.append("citizenship", citizenshipField.value);
                if (validators.required(citizenshipField.value) !== true ) {
                    alert('citizenshipField ' + validators.required(citizenshipField.value));
                    return false;
                }

                formData.append("churchRel", churchRelField.value);
                formData.append("personalWebSite", personalWebSiteField.value);

                //contact
                formData.append("phoneNumber", phoneNumberField.value);
                if (validators.required(phoneNumberField.value) !== true ) {
                    alert('PhoneNumberField ' + validators.required(phoneNumberField.value));
                    return false;
                }
                
                formData.append("homePhoneNumber", homePhoneNumberField.value);

                formData.append("email", emailField.value); //validate required email format 
                
                if (validators.required(emailField.value) !== true ) {
                    alert('EemailField ' + validators.required(emailField.value));
                    return false;
                }
                else if (validators.email(emailField.value) !== true)
                    {
                        alert `Entered emailField.value is not valid` ; //${validators.required(emailField.value)}`;
                        return false;
                    }
                
                formData.append("remark", remarkField.value);

                //address                
                formData.append("houseNumber", houseNumberField.value);
                formData.append("bldgNumber", bldgNumberField.value);
                formData.append("brgyNumber", brgyNumberField.value);
                formData.append("streetNumber", streetNumberField.value);
                formData.append("streetName", streetNameField.value);
                formData.append("region", regionField.value);
                formData.append("yearsOfResidency", yearsOfResidencyField.value);
                
                formData.append("city", cityField.value);
                formData.append("country", countryField.value);
                
                //company detail
                formData.append("profession", professionField.value);
                formData.append("company", companyField.value);
                formData.append("companyPhone", companyPhoneField.value);
                formData.append("companyPlace", companyPlaceField.value);
                formData.append("companyWebSite", companyWebSiteField.value);

        
                formData.append("file", fileField.files[0]);
            
                formData.append("fileImg", fileImgField.files[0]);
                
                formData.append("fileVideo", fileVideoField.files[0]);
                
                //data creation
                formData.append("createdBy", createdByField.value);
                formData.append("dateCreated", dateCreatedField.value);
                formData.append("timestamp", timestampField.value);
                
                const idElArray = document.querySelectorAll('.list-item');
                let idArray = [];
               
//                if (!personIdField.idMembership === [])
//                {
                //    idArray = personIdField.idMembership;
                  //  const idArray = document.querySelectorAll('.list-item');
                    console.log('idElArray ' + idElArray.length);
                    const idArraySize = idElArray.length;
//                    console.log('orgGroupField.value 2 ' + Array.from(idElArray[0].attributes).map(attr => `"${attr.name}"="${attr.value}"`)); 
                    idElArray.forEach((el, index) => { 
                        //console.log('idElArray 2 ' +  ' ' + el.getAttribute("data-memberId").value);
                        //console.log('el.dataset.memberId ' +  ' ' + el.dataset.memberId + ' ' + memberIdField.value);
                        //el.dataset.memberId = memberIdField.value;
                        //const idElArray = document.querySelectorAll('.list-item');

//                        if (validators.required(el.orgGroup.value) !== true ) {
//                            alert('dateIssueField ' + validators.required(el.orgGroup.value));
//                            return false;
//                        }
//                        if (validators.required(el.texts.value) !== true ) {
//                            alert('DescriptionField ' + validators.required(el.texts.value));
//                            return false;
//                        }
//                
//                        if (validators.required(el.memberId.value) !== true ) {
//                            alert('dateIssueField ' + validators.required(el.memberId.value));
//                            return false;
//                        }
//
//                        if (validators.required(el.dateIssue.value) !== true ) {
//                            alert('DateIssueField ' + validators.required(el.dateIssue.value));
//                            return false;
//                        }
//
//                        if (validators.required(el.dateExpire.value) !== true ) {
//                            alert('dateExpireField ' + validators.required(el.dateExpire.value));
//                            return false;
//                        }
                        //const item = document.getElementById(`item${index}`);
//                        if (index >= idArraySize-1)
//                          return;
                        console.log(`memberId${index}` + document.getElementById(`memberId${index}`) || null + ' ' + index);
                        //if (!document.getElementById(`memberId${index}`))
                            
                        const itemMemberId = document.getElementById(`memberId${index}`) || null;
                        const itemStatus = document.getElementById(`status${index}`) || null;                                                
                        const itemOrgGroup = document.getElementById(`orgGroup${index}`) || null;
                        const itemTexts = document.getElementById(`texts${index}`) || null;
                        const itemDateIssue = document.getElementById(`dateIssue${index}`) || null;
                        const itemDateExpire = document.getElementById(`dateExpire${index}`) || null;
                        
                        const idMembership = {
                            memberId : itemMemberId.value ,
                            status : itemStatus.value,                                                  
                            orgGroup : itemOrgGroup.value  ,
                            texts : itemTexts.value ,//formData.texts
                            dateIssue : itemDateIssue.value ,
                            dateExpire : itemDateExpire.value  
                        };
                        idArray[index] = idMembership;
                        //idArray.push() =idMembership;

                    });                
                    
                    //idMembershipField.value = idArray;
//                }
                    
                formData.append("idMembership", JSON.stringify(idArray));


                try
                {    
//                    alert("res ");
                    const res = await fetch(`${BACKEND_URL}/savePerson/${personIdField.value.trim()}`, {
                        method: 'POST',
  //                      headers: { 'Content-Type': 'application/json' },
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(personData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    //alert("fetch(`${BACKEND_URL}/addUser`,  ");              
                    const resultData = await res.json(); 
                    if (!resultData) throw new Error(`Server error: ${resultData.status}`);	
                                
                    if (resultData.success) {
                        console.log('resultData.success ' + resultData.success);
                        if (!resultData?.files?.fileImg)                        
                        {
                        console.log('resultData.success ' + resultData.success);
                            
                            idpicField.src = `../uploads/${resultData?.files?.fileImg?.filename || null}`;
                            idpicField.load;
                            idpicField.onerror = () => alert('err. ' + idpicField.src);
//                                + ' ' + resultData.files.fileImg[0].path
//                                + ' ' + resultData.files.fileImg[0].filename
//                                + ' ' + resultData.files.fileImg[0].orginalname);
                        }
                        
                        //fileVideoNameField.value = data.files.fileVideo.originalname;
//                        if (!(resultData?.files?.fileVideo === null)) 
                        if (!resultData?.files?.fileVideo === null) 

                        {
                            idVideoField.src = `../uploads/${resultData?.files?.fileVideo[0].filename || null}`; //data.files.fileImg.path;                            
                            idVideoField.load;
                            idVideoField.onload = () => alert('video loaded.');
                        }
//                        console.log('setReadOnlyToForm() ' + personIdField.value );
                        setReadOnlyToForm();
                    alert (`Person : ${personIdField.value} saved successfully.`);    
                    }
            
                    else {
                        throw new Error(`Data : ${resultData.message} `);
                    }
                    document.getElementById("result").textContent = resultData.message; // +   
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error12: " + err + " " ;
				}
            }

            async function getPersonMemberIDs() {
  		try {
                    
                    // Render updated data in a table
                    let outputDiv = document.getElementById('outputPersonMemberIDs');
                    let html = "";
                    //const personId = document.getElementById('personId');
                    let bgColor = ""; 
                    const ids = person.idMembership;
                    //console.log('person.personId? ' + person.personId + ' '  + ids[0].orgGroup);
                    
                    ids.forEach((memberId, index) => {
                        console.log('memberId ' +  memberId.orgGroup + ' ' +  memberId.texts + ' ' + memberId.status + ' ' + index);
                        let ASelected = "";
                        let INSelected = "";
                        let LSelected = "";
                        let CSelected = "";
                        let TSelected = "";
                        
                        if (memberId.status === "A" )
                            ASelected = 'selected';
                           else 
                               ASelected = "";
                         
                        if (memberId.status === "IN" )
                            INSelected = 'selected';
                           else 
                               INSelected = ""; //value = ${memberId.status}

                        if (memberId.status === "L" )
                            LSelected = 'selected';
                           else 
                               LSelected = ""; //value = ${memberId.status}

                        if (memberId.status === "C" )
                            CSelected = 'selected';
                           else 
                               CSelected = ""; //value = ${memberId.status}
                        if (memberId.status === "T" )
                            TSelected = 'selected';
                           else 
                               TSelected = ""; //value = ${memberId.status}


                        html +=   
                            `<div  class="list-item"  tabindex="0"  style="border:2px solid #c0c0c0;"
                                    <div class="row w3-margin-left">                                        
                                            Org/Group (*): <br><input   type = "text"  id="orgGroup${index}" size="15" value = ${memberId.orgGroup}> 
                                                               <select id="status${index}"   >
                                                                    <option value="A" ${ASelected} >Active</option>
                                                                    <option value="IN" ${INSelected}>Inactive</option>
                                                                    <option value="L" ${LSelected}>Lost</option>
                                                                    <option value="C" ${CSelected}>Cancelled</option>
                                                                    <option value="T" ${TSelected}>Temporary</option>
                                                                </select> 
                                            Description (*): <br><input   type = "text"  id="texts${index}" size="15" value = "${memberId.texts}"> <br>                                              
                                            Member Id (*): <br><input   type = "text"  id="memberId${index}" size="15" value = ${memberId.memberId}> <br>                       
                                            Date Issue (*): <br><input   type = "date"  id="dateIssue${index}" size="15" value = ${memberId.dateIssue}> <br>                       
                                            Date Expire :  <br><input   type = "date"  id="dateExpire${index}" size="15" value = ${memberId.dateExpire}> <br>                       
                                    </div>
                            </div> <br>`;
                        
                        
//                            html +=   
//                            `<div  class="container list-item"  tabindex="0" onDblClick="openPerson(event)" style="border:2px solid #c0c0c0;"
//                                                                data-pid = ${memberId.memberId}
//                                                                >     
//                                    <div class="row w3-margin-left">                                        
//    			                <div class="col-md-3 ">
//                                            <input   type = "label"  id="lblOrgGroup" size="20" value = ${memberId.orgGroup}>                        
//			                </div>
//
//    			                <div class="col-md-9 ">
//                                            <input   type = "label"  id="lblTexts" size="20" value = ${memberId.texts}>                        
//			                </div>
//                                    </div>
//                                    <div class="row w3-margin-left">
//    			                <div class="col-md-3 ">
//                                            <input   type = "label"  id="lblMemberId" size="20" value = ${memberId.memberId}>                        
//			                </div>
//
//    			                <div class="col-md-4 ">
//                                            <input   type = "label"  id="lblDateIssue" size="20" value = ${memberId.dateIssue}>                        
//			                </div>
//
//    			                <div class="col-md-5 ">
//                                            <input   type = "label"  id="lblDateExpire" size="20" value = ${memberId.dateExpire}>                        
//			                </div>
//                                    </div>   
//                            </div>`;

                        
    
                        }
                        );
                    
                        outputDiv.innerHTML = html;
                        console.log(' html ' + html);

                    const items = document.querySelectorAll('.list-item');
                    
                    
                    items.forEach((item, index) => {
                        //console.log(' item index ' + index + ' ' + item.memberId + ' ' + item.status); 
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
                        }
                        //console.log(' itemMemberId 111 ' + document.getElementById(`"memberId${index}"`));
//                        const itemMemberId = document.getElementById(`"memberId${index}"`) || null;
//                        const itemStatus = document.getElementById(`status${index}`) || null;                                                
//                        const itemOrgGroup = document.getElementById(`orgGroup${index}`) || null;
//                        const itemTexts = document.getElementById(`texts${index}`) || null;
//                        const itemDateIssue = document.getElementById(`dateIssue${index}`) || null;
//                        const itemDateExpire = document.getElementById(`dateExpire${index}`) || null;
//                        console.log(' itemMemberId ' + itemMemberId.value);
//                        console.log(' itemStatus ' + itemStatus.value);
//                        console.log(' itemOrgGroup ' + itemOrgGroup.value);
//                        console.log(' itemTexts ' + itemTexts.value);
//                        console.log(' itemDateExpire ' + itemDateExpire.value);
                            
                        });
                        
                    });    
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                    }                
            }
                
            function clearListItems() {
                const clearItems = document.querySelectorAll('.list-item-selected');
                    clearItems.forEach(el => {
                           el.classList.remove('list-item-selected');
                         //   alert('selected ' + el.classList[index] + ' ' + (el.classList[index] === 'selected')); 
                            el.style.backgroundColor = '';}
                        );
                            
            }


$(function() {
        $('#b_info').on('click', 
		function(){ 
                    document.location.href='http://192.168.1.148:3000/';
                    });
        });

    
function validateFields(field) {
    if (validators.required(field)  !== '' )
           {
            alert (field + ' ' + validators.required(field));
            return false;
        }    
    else return;
    
}    

const validators = {
    required: (val => val.toString().trim() !== '' || "This field is required."),   
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'Invalid email format',
    date: (val) => {
        const date = new Date(val);
        return !isNaN(date.getTime()) || 'Invalid date';
    },
    minLength: (min) => (val) => val.length >= min || `Minimum ${min}characters`
};

function validate (data, rules) {
    const errors = {};
    for (const  [field, fieldRules] of Object.entries(rules)) {
            for (const rule of fieldRules) {
                if (rule !== true)
                //if result !== true
                {
                    errors[field] = rule;
                    break;
                }
            }
            return errors;
        }
    
}


