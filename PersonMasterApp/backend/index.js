
/* global process, error */

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
//const fs = require('fs');
const fs = require('fs').promises;
//const dayjs = require('day.js');
//const usFormatter = new Intl.DateTimeFormat('en-US',{year: 'numeric', month: '2-days-5',day: '2-days-5'});
//const fullFormatter = new Intl.DateTimeFormat('en-GS',{dateStyle: 'feu', timeStyle: 'Short',timezone: 'America/NewYork'});

const app = express();
//const PORT = 3200;

const args = process.argv.slice(2);
const PORT = args[0] || process.env.PORT || 3500;

const url = require('url');
const mimeTypes = {
    '.html': 'text/html',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.mp4': 'video/mp4'
};

async function readIfExists(path) {
    try {
        return await fs.readFile(path, 'utf8');
    }
    catch (err) {
        if (err.code === 'ENOENT') {
            //"Error NO ENTity = file missing
            return null; //file doesnt exists
        }
        throw err; //real error - rethrow
    }
    
}

async function existsAsync(filePath) {
    try {
        await fs.access(filePath);
        return true;
    }
    catch  {
            return false; //file doesnt exists
        
    }
    
}

function filterPersons(personArray, params = {}) {
    return personArray.filter(person => {
        if (params.personId !== undefined) {
            if (person.personId !== params.personId)
                return false;
        }
        if (params.phoneNumber !== undefined) {
            if (person.phoneNumber !== params.phoneNumber)
                return false;
            
        }
        if (params.firstName !== undefined) {
            if (person.firstName !== params.firstName)
                return false;
            
        }        
        if (params.middleName !== undefined) {
            if (person.middleName !== params.middleName)
                return false;
            
        }        
            
        if (params.lastName !== undefined) {
            if (person.lastName !== params.lastName)
                return false;
            
        }        
        if (params.birthDate !== undefined) {
            if (person.birthDate !== params.birthDate)
                return false;
            
        }        
        if (params.age !== undefined) {
            if (person.age !== params.age)
                return false;
            
        } 
        if (params.personType !== undefined) {
            if (person.personType !== params.personType)
                return false;
            
        }         
        return true;
//        if (params.searchText) {
//            const text = params.searchText.toLowerCase();
//            const titleMatch = post.title.toLowerCase().includes(text);
//            if (!titleMatch) return false;
//            
//        }        
        
        
        
        
        
    });
}





//var urlencodedParser = bodyParser.urlencoded({ extended: false })
app.use(cookieParser());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true})); // for form data
const filePath = path.join(__dirname, 'filerecs', 'person', 'personfile.json');
//const filePersonPath = path.join('file:///E:/themasterpage.github.io/UseTheApp/backend/', 'filerecs', 'user', 'userfile.json');
//filePersonPath E:\themasterpage.github.io\PostItApp\backend\filerecs\user\userfile.json
const fileSqPath = path.join(__dirname, 'filerecs', 'person', 'personfile_sq.json');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, 'uploads/'));
    },
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const safeName = file.originalname.replace(/\s+/g, '-');
        cb(null, `${timestamp}-${safeName}`);
    }
});

const upload = multer({storage: storage});



//app.use(express.static(
//  path.join(__dirname, '../')));
//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Serve static files from the "frontend" folder
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(express.static(path.join(__dirname))); //serves all files automatically)));
console.log("Start: ");



//cookies sent by the client
app.get('/cookies', function (req, res) {
    console.log("Cookies: ", req.cookies);
});
console.log("/cookies ");

console.log("/");

// Default route: serve index.html

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});



console.log("/addPerson");
app.post('/addPerson', upload.fields([{name: 'file', maxCount: 1},
    {name: 'fileImg', maxCount: 1},
    {name: 'fileVideo', maxCount: 1}]),
        async function (req, res) {
            console.log("Got a POST request for the addPost");

            var records = req.body; // should be an array
            var formData = req.body; // text + hidden fields
            var userData = req.body;

            if (!Array.isArray(records)) {
                records = [records];
            }

//            console.log("records:", records);
            if (records.length === 0) {
                return res.status(400).json({error: 'No records provided'});
            }

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};

                //if (fs.exists(filePath)) {
                
               //     const fileContent = await fs.readFile(filePath, 'utf-8');
               //     existingData = JSON.parse(fileContent);
                    //console.log("existingData :", existingData);
                    //console.log("records :", records);
                //}

                const fileContent = await readIfExists(filePath);
                if (!fileContent === null)
                {
                    existingData = JSON.parse(fileContent);
                }
                
                
                const file = req.files.file || null;
                const fileImg = req.files.fileImg || null;
                const fileVideo = req.files.fileVideo || null;

//    if (!file && !fileImg && !fileVideo) {
//        return;
//        res.status(400).send('No files uploaded.');
//    }


//    console.log("records.length:", records.length);

                // Append new records into existingData
                for (const record of records) {
                    //obtain seq number post_sq.json
                    // Read existing file (or start empty if not found)
                    let postSqData = {};
                    let postSqId = 1;

                    //if (fs.exists(fileSqPath)) {
//                        const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));
                    //}

//                const fileSqContent = await readIfExists(fileSqPath);
//                if (!fileSqContent === null)
//                {
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));
//                }
                
                if (!await existsAsync(fileSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
                postSqData = JSON.parse(fileSqContent);
                postSqId = postSqData.sq;
                postSqData.sq = postSqId + 1;
                await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));

                    existingData[postSqId] = record;
//                    console.log('postSqId ' + postSqId);
                    existingData[postSqId].id = postSqId;
                    existingData[postSqId].timestamp = Date.now();
                    existingData[postSqId].files = {
                        file: file ? {originalname: file[0].originalname,
                            filename: file[0].filename,
                            path: `../uploads/${file[0].filename}`,
                            size: file[0].size,
                            type: file[0].mimetype}
                        : null,
                        fileImg: fileImg ? {originalname: fileImg[0].originalname,
                            filename: fileImg[0].filename,
                            path: `../uploads/${fileImg[0].filename}`,
                            size: fileImg[0].size,
                            type: fileImg[0].mimetype}
                        : null,
                        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
                            filename: fileVideo[0].filename,
                            path: `../uploads/${fileVideo[0].filename}`,
                            size: fileVideo[0].size,
                            type: fileVideo[0].mimetype}
                        : null
                    };

                    //const userData = record;
                    //existingData.push(userData);
                }
                // Write back to file
                await fs.writeFile(filePath, JSON.stringify(existingData, null, 2));
//                console.log("after fs.writeFileSync ", req.files);
//                const file_lock = filePath_lock + postSqId;
//                
//                 
//                if (!fs.existsSync(file_lock)) {  //file is locked
//                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));
//                        //rename postFile_lock_postId.json to  postFile.json
//                    
//                    }
//                else
//                {
//                    const fileContent = fs.readFileSync(file_lock, 'utf-8');
//                        postSqData = JSON.parse(fileContent);
//                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));                    
//                }
                
                
                // Send back the updated data to frontend
                const newFiles = req.files; //new uploaded files
//                console.log("after fs.writeFileSync formData", formData);
                const finalFiles = {
                    file: newFiles.file || {
                        originalname: formData.existing_file_original,
                        filename: formData.existing_file_name,
                        path: formData.existing_file_path,
                        url: formData.existing_file_original
                    },
                    fileImg: newFiles.fileImg || {
                        originalname: formData.existing_fileImg_original,
                        filename: formData.existing_fileImg_name,
                        path: formData.existing_fileImg_path,
                        url: formData.existing_fileImg_original
                    },
                    fileVideo: newFiles.fileVideo || {
                        originalname: formData.existing_fileVideo_original,
                        filename: formData.existing_fileVideo_name,
                        path: formData.existing_fileVideo_path,
                        url: formData.existing_fileVideo_original
                    }
                };
//                console.log("after fs.writeFileSync newFiles", newFiles);
//                console.log("after fs.writeFileSync finalFiles", finalFiles);

                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData,
                    files: finalFiles
                });
//    console.log(' bye bye ');
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });

console.log("/addPersonAsync");
//app.addPerson('/addPersonAsync', upload.fields([{name: 'file', maxCount: 1},
//    {name: 'fileImg', maxCount: 1},
//    {name: 'fileVideo', maxCount: 1}]),
//        async function (req, res) {
//            console.log("Got a PERSON request for the addPersonAsync");
//
//            var records = req.body; // should be an array
//            var formData = req.body; // text + hidden fields
//            var userData = req.body;
//
//            if (!Array.isArray(records)) {
//                records = [records];
//            }
//
////            console.log("records:", records);
//            if (records.length === 0) {
//                return res.status(400).json({error: 'No records provided'});
//            }
//
//            try {
//
//                // Read existing file (or start empty if not found)
//                let existingData = {};
//
//                if (!await existsAsync(filePath))
//                {
//                    return res.status(404).json({error: 'Datfile not found'});
//                }
//
//                const fileContent = await fs.readFile(filePath, 'utf-8');
//                existingData = JSON.parse(fileContent);
//
//
//                const file = req.files.file || null;
//                const fileImg = req.files.fileImg || null;
//                const fileVideo = req.files.fileVideo || null;
//
//
//                // Append new records into existingData
//                for (const record of records) {
//                    //obtain seq number post_sq.json
//                    // Read existing file (or start empty if not found)
//                    let personSqData = {};
//                    let personSqId = 1;
//
//                if (!await existsAsync(fileSqPath))
//                {
//                    return res.status(404).json({error: 'Datfile not found'});
//                }
//
//                const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
//                personSqData = JSON.parse(fileSqContent);
//                personSqId = personSqData.sq;
//                personSqData.sq = personSqId + 1;
//                await fs.writeFile(fileSqPath, JSON.stringify(personSqData, null, 2));
//
//                    existingData[personSqId] = record;
//                    //console.log('personSqId ' + personSqId);
//                    existingData[personSqId].id = personSqId;
//                    //existingData[personSqId].createdBy = userId;                    
//                    existingData[personSqId].timestamp = Date.now();
//                    existingData[personSqId].dateCreated = new Date(existingData[personSqId].timestamp);
//                    
//                    existingData[personSqId].files = {
//                        file: file ? {originalname: file[0].originalname,
//                            filename: file[0].filename,
//                            path: `../uploads/${file[0].filename}`,
//                            size: file[0].size,
//                            type: file[0].mimetype}
//                        : null,
//                        fileImg: fileImg ? {originalname: fileImg[0].originalname,
//                            filename: fileImg[0].filename,
//                            path: `../uploads/${fileImg[0].filename}`,
//                            size: fileImg[0].size,
//                            type: fileImg[0].mimetype}
//                        : null,
//                        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
//                            filename: fileVideo[0].filename,
//                            path: `../uploads/${fileVideo[0].filename}`,
//                            size: fileVideo[0].size,
//                            type: fileVideo[0].mimetype}
//                        : null
//                    };
//
//                }
//                // Write back to file
////                fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
//                await fs.writeFile(filePath, JSON.stringify(existingData, null, 2)); //async update
//                
////                console.log("after fs.writeFileSync ", req.files);
////                const file_lock = filePath_lock; // + personSqId;
////                
////                setInterval(() => {
////	  
////                    if (!fs.existsSync(file_lock)) {  //file is locked
////                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));
////                        //rename personFile_lock_personId.json to  personFile.json
////                        process.exit(1);
////                        } 
////                }, 50); //setInterval time = 50ms
//
//
//                
//                // Send back the updated data to frontend
//                const newFiles = req.files; //new uploaded files
////                console.log("after fs.writeFileSync formData", formData);
//                const finalFiles = {
//                    file: newFiles.file || {
//                        originalname: formData.existing_file_original,
//                        filename: formData.existing_file_name,
//                        path: formData.existing_file_path,
//                        url: formData.existing_file_original
//                    },
//                    fileImg: newFiles.fileImg || {
//                        originalname: formData.existing_fileImg_original,
//                        filename: formData.existing_fileImg_name,
//                        path: formData.existing_fileImg_path,
//                        url: formData.existing_fileImg_original
//                    },
//                    fileVideo: newFiles.fileVideo || {
//                        originalname: formData.existing_fileVideo_original,
//                        filename: formData.existing_fileVideo_name,
//                        path: formData.existing_fileVideo_path,
//                        url: formData.existing_fileVideo_original
//                    }
//                };
//
//                res.json({
//                    message: 'Record added successfully',
//                    success: true,
//                    data: existingData,
//                    files: finalFiles
//                });
//
//            } catch (err) {
//                res.status(500).json({sucess: false,
//                    error: 'File/database error',
//                    details: err.message});
//
//            }
//
//        });



app.get('/getPersons/:id', async function  (req, res) {
    console.log("Got a GET request for /getPersons");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    const id = req.params.id.trim();
    try {
        const fileContent =  await fs.readFile(filePath, 'utf-8',
                function (err, data) {
                    console.log(data);
                    res.end(data);
                });



        existingData = JSON.parse(fileContent);

        var person = existingData[id];
        if (!person)  {
          //  console.log( ' not found error ');
            return res.status(404).json({success: false, message: `existingData${id} not found`});
        }
        delete existingData[id];  
        
        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        sortedData = [...recordsArray].reverse();
    
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(existingData).length,
        data: sortedData
    });
    //console.log('bye');
});


console.log('/getPersons');
app.get('/getPersons', async function  (req, res) {
    console.log("Got a GET request for /getPersons");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    try {
    //if (fs.existsSync(filePath)) {
        console.log("filePath " + filePath);
        const fileContent =  await fs.readFile(filePath, 'utf-8');


        existingData = JSON.parse(fileContent);
        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        sortedData = [...recordsArray].reverse();
        console.log("filePath 3" + filePath);
        //sortedData = recordsArray;
        
            // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        success: true,
        count: Object.keys(existingData).length,
        data: sortedData
    });
    console.log('bye');
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }

});

console.log('/search');
app.get('/search', async function  (req, res) {
    console.log("Got a GET request for /search");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    const params = {
                personId : req.query.personId ? req.query.personId  : undefined,
                phoneNumber : req.query.phoneNumber ? req.query.phoneNumber : undefined,
                firstName : req.query.firstName ? req.query.firstName : undefined,
                middleName : req.query.middleName ? req.query.middleName : undefined,
                lastName : req.query.lastName ? req.query.lastName : undefined,
                birthDate : req.query.birthDate ? req.query.birthDate : undefined,
                age : req.query.age ? req.query.age : undefined,
                personType : req.query.personType ? req.query.personType : undefined
        };

    try {

        //querystring.parse(str); // Returns { prop1: value1, prop2: value2}

        //const searchTerm = (req.query.q || '').trim().toLowerCase();
        console.log('searchTerm 1 ' + req.query.personId);
        
//        if (!searchTerm) { 
//            return res.json([]);
//        }; //empty search = empty results
        
        const fileContent =  await fs.readFile(filePath, 'utf-8');
        

        existingData = JSON.parse(fileContent);
        let persons = existingData;
        
    if (persons.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (persons.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(persons)) {
          persons = [persons];
          existingData = persons;
      }
    }
    else
    {
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(persons)) {
        persons = Object.entries(persons).map(([key, value]) => ({
        personId: key,   // preserve "user1", "user2", "user3"
        phoneNumber: value.phoneNumber,
        firstName: value.firstName,
        middleName: value.middleName,
        suffixName: value.suffixName,        
        lastName: value.lastName,
        birthDate: value.birthDate,
        age: value.age,
        personType: value.personType,
        files: { file: value.files.file, fileImg: value.files.fileImg, fileVideo: value.files.fileVideo }
        
        //...value           // include the actual user fields
        }));
        existingData = persons;
      }
   }
            
        
        //filter titles (case insensitive)
//        const results = persons.filter(person => person.firstName?.toLowerCase().includes(searchTerm));
//        if (!searchTerm) { 
//            const results = persons;
//        }
//        else {
//            const results = persons.filter(person => person.firstName?.toLowerCase().includes(searchTerm));
//        }; //empty search = empty results

        console.log("params  " + persons.length + ' ' + params.personId + ' ' + params.firstName);

        const results = filterPersons(persons, params);
        

        console.log("results  " + results.length);
                console.log("existingData  " + existingData.length);

        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
//        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        recordsArray = Array.isArray(results) ? results : Object.values(results || {});

        sortedData = [...recordsArray].reverse();
        console.log("sortedData  " + sortedData);

    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(results).length,
        data: sortedData
    });

        
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    console.log('bye');
});



app.get('/getPostsAndReponses', async function  (req, res) {
    console.log("Got a GET request for /getPosts");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    try {
        const fileContent =  await fs.readFile(filePath, 'utf-8');

// If it's not already an array, convert object into array of {identifier, ...fields}
//  if (!Array.isArray(records)) {
//    records = Object.entries(records).map(([key, value]) => ({
//      user: key,   // preserve "user1", "user2", "user3"
//      name: value.name,
//      password: value.password,
//      profession: value.profession,
//      id: value.id
//     //...value           // include the actual user fields
//    }));
//  }
        existingData = JSON.parse(fileContent);
        
        const id = req.params?.id || null;
       // console.log("param id  " + id);

        personResponse = existingData[id];
        //console.log("personResponse  " + [personResponse.responses.comments].length);
        if (!personResponse)  {
          //  console.log( ' not found error ');
            return res.status(404).json({success: false, message: `personResponseId ${id} not found`});
        }

        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        sortedData = [...recordsArray].reverse();
    //}
    
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(existingData).length || 0,
        data: sortedData,
        views: personResponse.responses.views.length || 0,
        likes: personResponse.responses.likes.length || 0,
        dislikes: personResponse.responses.dislikes.length || 0
        
    });
   // console.log('bye');
});


console.log("/addGroupIDMembership");
//app.person('/addGroupMemberID/:id', 
//        async function (req, res) {
//            console.log("Got a POST request for the homepage...");
//
////            var records = req.body; // should be an array
//            //var formData = req.body; // text + hidden fields
////            console.log("formData "  + req.body.commentTexts + " " + req.body.user); 
//            //console.log("formData 2" + formData.personId ); 
//            //var userData = req.body;
//
//            try {
//
//                // Read existing file (or start empty if not found)
//                let existingData = {};
//                let personResponse = {};
//                const id = req.params?.id || null;
//
//                //if (fs.existsSync(filePostReponsesPath)) {
////                    const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
////                    existingData = JSON.parse(fileContent);
//                //}
//
////                const fileContent = await readIfExists(filePostReponsesPath);
////                if (!fileContent === null)
////                {
////                    existingData = JSON.parse(fileContent);
////                }
//
//                if (!await existsAsync(filePostReponsesPath))
//                {
//                    return res.status(404).json({error: 'Datfile not found'});
//                }
//
//                const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
//                existingData = JSON.parse(fileContent);
//
//                let personReponsesSqData = {};
//                let personReponsesSqId = 0;
//
//                if (!await existsAsync(filePostReponsesSqPath))
//                {
//                    return res.status(404).json({error: 'Datfile not found'});
//                }
//
//                const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
//                    personReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    personReponsesSqId = personReponsesSqData.sq;
//                    personReponsesSqData.sq = personReponsesSqId + 1;
//                    fs.writeFile(filePostReponsesSqPath, JSON.stringify(personReponsesSqData, null, 2));
//                
//
////                console.log('personReponsesSqId ' + personReponsesSqId);
//                const newComment = {
//                    commentId : personReponsesSqId ,
//                    user : req.body.user  ,
//                    timestamp: req.body.personTimestamp,
//                    dateCreated: req.body.dateCreated,
//                    texts : req.body.commentTexts.trim() //formData.texts
//                };
//
////console.log( ' id ' + id + ' ' + req.body.personBy + ' ' + req.body.title + ' ' + req.body.personTimestamp + ' ' + req.body.vidSrc );
//                if (!existingData[id]) {
//                    existingData[id] = {
//                    createdBy: req.body.createdBy,
//                    title: req.body.title,
//                    timestamp: req.body.personTimestamp,
//                    dateCreated: req.body.dateCreated,
//                    vidSrc: req.body.vidSrc,
//                    responses: {comments: [],
//                                views: [],
//                                likes:  [],
//                                dislikes:  []                                
//                      }   
//                    };
//                    
//                }
//                
//                existingData[id].responses?.comments.push(newComment);
//             //   console.log('existingData[id] ' + JSON.stringify(existingData)); 
//
//
//                await fs.writeFile(filePostReponsesPath, JSON.stringify(existingData, null, 2));
//            //    console.log('existingData ' + JSON.stringify(existingData)); 
//
//
//                res.json({
//                    message: 'Record added successfully',
//                    success: true,
//                    data: existingData
// //                   files: finalFiles
//                });
//
//            } catch (err) {
//                res.status(500).json({sucess: false,
//                    error: 'File/database error',
//                    details: err.message});
//
//            }
//
//        });



app.get('/getGroupMembership/:id', async function  (req, res) {
    console.log("Got a GET request for /getGroupMembership/:id");
    //res.send('Page Listing');
    
    var records = req.body;
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let personResponse = {};
    
    //let sortedData = {};
    let sortedCommentsNewest = {};
    
//        let count = 0;
//            let views = 0;
//            let likes = 0;
//            let dislikes = 0;

    try {
    //if (fs.existsSync(filePath)) {
        //console.log("filePostReponsesPath " + filePostReponsesPath);
        const fileContent =  await fs.readFile(filePostReponsesPath, 'utf-8');

        existingData = JSON.parse(fileContent); //person_response
        
        
        const id = req.params?.id || null;
        //console.log("param id  " + id);

        personResponse = existingData[id];
        //console.log("personResponse  " + [personResponse.responses.comments].length);
        if (!personResponse)  {
            console.log( ' not found error ');
            return res.status(404).json({success: false,
        message: 'Comments read ',
        count:  0,  //Object.keys(existingData).length, 
        views:  0,
        likes:  0,
        dislikes:  0 });
                //success: false, message: `personResponseId ${id} not found`});
        }
        
        // Append new records into existingData
//        for (const record of records) {
//            existingData[record.id] = record;
//        }
//        let sortedCommentsNewest = [];
//        sortedCommentsNewest = [personResponse.responses.comments || []].sort((a,b) => {
//            return Number(b.timestamp) - Number(a.timestamp);
//        });
        
        
        sortedCommentsNewest = [...personResponse.responses.comments].reverse();
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
            
            
    // Send back the updated data to frontend
    res.json({
        success: true,
        message: 'Comments read ',
        count: personResponse.responses.comments.length || 0,  //Object.keys(existingData).length, 
        comments: sortedCommentsNewest,
        views: personResponse.responses.views.length || 0,
        likes: personResponse.responses.likes.length || 0,
        dislikes: personResponse.responses.dislikes.length || 0
    });
    //console.log('bye');
});

app.get('/getPersonResponses/:id', async function  (req, res) {
    console.log("Got a GET request for /getPostResponses/:id");
    //res.send('Page Listing');
    
  //  var records = req.body;
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let personResponse = {};
    
    //let sortedData = {};
//    let sortedCommentsNewest = {};
    
//        let count = 0;
//            let views = 0;
//            let likes = 0;
//            let dislikes = 0;

    try {
    //if (fs.existsSync(filePath)) {
        //console.log("filePostReponsesPath " + filePostReponsesPath);
        const fileContent =  await fs.readFile(filePostReponsesPath, 'utf-8');

        existingData = JSON.parse(fileContent); //person_response
        //console.log("existingData  " + existingData);
        
        const id = req.params?.id || null;
        //console.log("param id  " + id);

        
        
        
        personResponse = existingData[id];
        //console.log("personResponse  " + [personResponse.responses.comments].length);
        if (!personResponse)  {
         //   console.log( ' not found error ');
            return res.status(404).json({success: false, message: `personResponseId ${id} not found`});
        }
        
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
            
            
    // Send back the updated data to frontend
    res.json({
        success: true,
        message: 'Comments read ',
        count: personResponse.responses.comments.length,  //Object.keys(existingData).length,
        personResponseData: personResponse,
        comments: personResponse.responses.comments.length || 0,
        views: personResponse.responses.views.length || 0,
        likes: personResponse.responses.likes.length || 0,
        dislikes: personResponse.responses.dislikes.length || 0
    });
  //  console.log('bye');
});

console.log('/:personId');
app.get('/:personId', async function (req, res) {
   console.log("Got a GET request for /personId");
   var personData = {};
   const fileContent = await fs.readFile(filePath, 'utf-8');
   
   var persons = JSON.parse(fileContent);
   var personData = [persons];
   const personId = req.params.personId.trim();
 
   
   var person = persons[personId];
   
   if (!person)  {
//       console.log( ' not found error ' );
      return res.status(404).json({success: false, message: `user ${personId} not found`});
   }
   else 
       console.log('person id ' + person.personId);

    const newFiles = req.files; //new uploaded files
    //console.log("newFiles " , newFiles );  
    const finalFiles = {
        file: {
            originalname: person?.files?.file?.originalname || null,
            filename: person?.files?.file?.filename || null,
            path: person?.files?.file?.path || null,
            url: person?.files?.file?.originalname || null
        },
        fileImg: {
            originalname: person?.files?.fileImg?.originalname || null,
            filename: person?.files?.fileImg?.filename || null,
            path: person?.files?.fileImg?.path || null,
            url: person?.files?.fileImg?.originalname || null
        },
        fileVideo: {
            originalname: person?.files?.fileVideo?.originalname || null,
            filename: person?.files?.fileVideo?.filename || null,
            path: person?.files?.fileVideo?.path || null,
            url: person?.files?.fileVideo?.originalname || null
        }
    };

//    console.log("finalFiles " , finalFiles );
    res.json({ message: `Data retrieved successfully! : `,
                success: true,
                personData: person,
                files: finalFiles
                
     });
});     

console.log("/savePerson/:personId");
app.post('/savePerson/:personId', upload.fields([{name: 'file', maxCount: 1},
                                    {name: 'fileImg', maxCount: 1},
                                    {name: 'fileVideo', maxCount: 1}]) , 
   async function (req, res) {
   console.log("Got a POST request for the homepage - savePerson");
   
    var records = req.body; // should be an array
    var formData = req.body; // text + hidden fields

    const personId = req.params?.personId.trim() || null;
       
    if (!Array.isArray(records)) {
        records = [records];
    }

    if (records.length === 0) {
        return res.status(400).json({ error: 'No records provided' });
    }

    try {



    // Read existing file (or start empty if not found)
    let existingData = {};
    let tempData = {};

                if (!await existsAsync(filePath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }
    
    
    //if (fs.existsSync(filePath)) {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
      tempData = existingData;
    ///console.log("existingData :", existingData);
    //console.log("records :", records);
    //console.log(" after records :" , tempData);
//}

    const file = req?.files?.file || null;
    const fileImg = req.files?.fileImg || null;
    const fileVideo = req.files?.fileVideo || null;

    const idList = JSON.parse(req.body.idMembership);
    //console.log("records.length:", records.length + ' ' + req.body.personId);

        let personSqData = {};
        let personSqId = 1 ;
        const year = new Date(Date.now()).getFullYear();
        //let personId = "";

//    const v_tempData = existingData[req.body.personId];
    const v_tempData = existingData[personId];
    
    const v_file = v_tempData?.files?.file || null;
    const v_fileImg = v_tempData?.files?.fileImg || null;
    const v_fileVideo = v_tempData?.files?.fileVideo || null;
           
    // Append new records into existingData
    for (const record of records) {
//        console.log("record 0 " + record.userId  );  
        existingData[record.personId] = record;
//        console.log("record 10 " + record.userId  );
        existingData[personId].idMembership = idList;      
        
        existingData[record.personId].files = {
        file: file ?  {originalname: file[0]?.originalname ,
                      filename: file[0]?.filename ,
                      path: `../uploads/${file[0]?.filename}` ,
                      size: file[0]?.size ,
                      type: file[0]?.mimetype } :
                      {originalname: (v_file?.originalname ? v_file?.originalname : null) ,
                      filename: (v_file?.filename ? v_file?.filename : null) ,
                      path: `../uploads/${(v_file?.filename ? v_file?.filename : null)}`,
                      size: (v_file?.size ? v_file?.size : null) ,
                      type: (v_file?.mimetype ? v_file?.mimetype : null) },
        fileImg: fileImg ? {originalname: fileImg[0]?.originalname ,
                      filename: fileImg[0]?.filename ,
                      path: `../uploads/${fileImg[0]?.filename}` ,
                      size: fileImg[0]?.size ,
                      type: fileImg[0]?.mimetype } :
                      {originalname: v_fileImg.originalname,
                      filename: v_fileImg.filename,
                      path: `../uploads/${v_fileImg.filename}`,
                      size: v_fileImg.size ,
                      type: v_fileImg.mimetype} ,
        fileVideo: fileVideo ? {originalname: fileVideo[0]?.originalname,
                      filename: fileVideo[0]?.filename, 
                      path: `../uploads/${fileVideo[0]?.filename}`,
                      size: fileVideo[0]?.size,
                      type: fileVideo[0]?.mimetype} :
                      {originalname: (v_fileVideo?.originalname ? v_fileVideo?.originalname : null) ,
                      filename: (v_fileVideo?.filename ? v_fileVideo?.filename : null) ,
                      path: `../uploads/${(v_fileVideo?.filename ? v_fileVideo?.filename : null)}`,
                      size: (v_fileVideo?.size ? v_fileVideo?.size : null) ,
                      type: (v_fileVideo?.mimetype ? v_fileVideo?.mimetype : null) } 
                                               
        };
      }
    //console.log("filePath 0 " + filePath );  
    
    // Write back to file
    await fs.writeFile(filePath,  JSON.stringify(existingData, null, 2));
 //   console.log("after fs.writeFileSync existingData " ,existingData );  
    // Send back the updated data to frontend
    const newFiles = req.files; //new uploaded files
  
    const finalFiles = {
        file: newFiles.file || {
            originalname: formData.existing_file_original || null,
            filename: formData.existing_file_name || null,
            path: formData.existing_file_path || null,
            url: formData.existing_file_original || null
            } ,
        fileImg: newFiles.fileImg || {
            originalname: formData.existing_fileImg_original || null ,
            filename: formData.existing_fileImg_name || null,
            path: formData.existing_fileImg_path || null,
            url: formData.existing_fileImg_original || null
        } ,
        fileVideo: newFiles.fileVideo || {
            originalname: formData.existing_fileVideo_original || null,
            filename: formData.existing_fileVideo_name || null,
            path: formData.existing_fileVideo_path || null,
            url: formData.existing_fileVideo_original || null
        } 
    };
           
    res.json({
      message: 'Record saved successfully',
      success: true,
      data: existingData,
      files: finalFiles
    });
    console.log(' bye bye ');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});

console.log("/savePerson");
app.post('/savePerson', upload.fields([{name: 'file', maxCount: 1},
                                    {name: 'fileImg', maxCount: 1},
                                    {name: 'fileVideo', maxCount: 1}]) , 
   async function (req, res) {
   console.log("Got a POST request for the homepage - savePerson");
   
    var records = req.body; // should be an array
    var formData = req.body; // text + hidden fields

    //const personId = req.params?.personId.trim() || null;
       
    if (!Array.isArray(records)) {
        records = [records];
    }

    if (records.length === 0) {
        return res.status(400).json({ error: 'No records provided' });
    }

    try {



    // Read existing file (or start empty if not found)
    let existingData = {};
    let tempData = {};

                if (!await existsAsync(filePath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }
    
    
    //if (fs.existsSync(filePath)) {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
//      tempData = existingData;
    ///console.log("existingData :", existingData);
    //console.log("records :", records);
    //console.log(" after records :" , tempData);
//}

    const file = req?.files?.file || null;
    const fileImg = req.files?.fileImg || null;
    const fileVideo = req.files?.fileVideo || null;
    
    const idList = JSON.parse(req.body.idMembership);
    //idMembership = req.body.idMembership || null; //idArray
  //  console.log("idMembership : ", idList);
    

    //console.log("records.length:", records.length + ' ' + req.body.personId);

//    const v_tempData = existingData[req.body.personId];
//    const v_file = v_tempData?.files?.file || null;
//    const v_fileImg = v_tempData?.files?.fileImg || null;
//    const v_fileVideo = v_tempData?.files?.fileVideo || null;

        let personSqData = {};
        let personSqId = 1 ;
        const year = new Date(Date.now()).getFullYear();
        let personId = "";
           
    // Append new records into existingData
    for (const record of records) {
//        console.log("record 0 " + record.userId  );  
        
                    
        if (!await existsAsync(fileSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }


        const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
        personSqData = JSON.parse(fileSqContent);
                
        personSqId = personSqData.sq;
        personSqData.sq = personSqId + 1;
        await fs.writeFile(fileSqPath, JSON.stringify(personSqData, null, 2));
        //console.log('personSqId x ' + personSqId);   
//    console.log('existingData[personSqId] = record ');    
                    
        personId = `${year}-${personSqId}`;

        existingData[personId] = record;
//        console.log("record 10 " + record.userId  );
                    existingData[personId].personId = personId;
                    existingData[personId].timestamp = Date.now();
                    existingData[personId].dateCreated = new Date(Date.now());
                     
                    existingData[personId].idMembership = idList;
//        const idMembership = {
//            memberId : personReponsesSqId ,
//            user : req.body.user  ,
//            timestamp: req.body.personTimestamp,
//            dateCreated: req.body.dateCreated,
//            texts : req.body.commentTexts.trim() //formData.texts
//                };
//
////console.log( ' id ' + id + ' ' + req.body.personBy + ' ' + req.body.title + ' ' + req.body.personTimestamp + ' ' + req.body.vidSrc );
//                if (!existingData[id]) {
//                    existingData[id] = {
//                    createdBy: req.body.createdBy,
//                    title: req.body.title,
//                    timestamp: req.body.personTimestamp,
//                    dateCreated: req.body.dateCreated,
//                    vidSrc: req.body.vidSrc,
//                    idMembership: []
//                    };
//                    
//                }

//    console.log(' existingData[personSqId].files');    
        existingData[personId].files = {
                        file: file ? {originalname: file[0].originalname,
                            filename: file[0].filename,
                            path: `../uploads/${file[0].filename}`,
                            size: file[0].size,
                            type: file[0].mimetype}
                        : null,
                        fileImg: fileImg ? {originalname: fileImg[0].originalname,
                            filename: fileImg[0].filename,
                            path: `../uploads/${fileImg[0].filename}`,
                            size: fileImg[0].size,
                            type: fileImg[0].mimetype}
                        : null,
                        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
                            filename: fileVideo[0].filename,
                            path: `../uploads/${fileVideo[0].filename}`,
                            size: fileVideo[0].size,
                            type: fileVideo[0].mimetype}
                        : null
        };
  //  console.log(' existingData[personSqId].files ' + personSqId);    
                    //existingData[personSqId].idMembership.personId = `${personSqId}`;
//                    existingData[personSqId].group[] = {
//                        idMembership : idMembership ? {
//                            memberId : idMembership.memberId,
//                            orgGroup : idMembership.orgGroup,
//                            texts : idMembership.texts,
//                            dateIssue : idMembership.dateIssue,
//                            dateExpire : idMembership.dateIssue,
//                            timestamp : Date.now(),
//                            dateCreated : new Date(Date.now() }
//                        : null
//                        } 
//
//                    };
                    
                    
    //console.log("existingData[personSqId].idMembership " , + personSqId + ' ' + existingData[personSqId].idMembership );  
                    
        
    }
//    console.log("filePath  " + filePath ); //+ ' ' + JSON.stringify(existingData, null, 2) );  
    
    // Write back to file
    await fs.writeFile(filePath,  JSON.stringify(existingData, null, 2));
//    await fs.writeFile(filePath,  JSON.stringify(existingData));
    
 //   console.log("after fs.writeFileSync existingData " ,existingData );  
    // Send back the updated data to frontend
//    console.log(' fs.writeFile(filePath ' + personSqId);    

           const newFiles = req?.files; //new uploaded files
//  console.log(' newFiles ' ); //+ newFiles); 
    const finalFiles = {
        file: newFiles.file || {
            originalname: formData.existing_file_original || null,
            filename: formData.existing_file_name || null,
            path: formData.existing_file_path || null,
            url: formData.existing_file_original || null
            } ,
        fileImg: newFiles.fileImg || {
            originalname: formData.existing_fileImg_original || null ,
            filename: formData.existing_fileImg_name || null,
            path: formData.existing_fileImg_path || null,
            url: formData.existing_fileImg_original || null
        } ,
        fileVideo: newFiles.fileVideo || {
            originalname: formData.existing_fileVideo_original || null,
            filename: formData.existing_fileVideo_name || null,
            path: formData.existing_fileVideo_path || null,
            url: formData.existing_fileVideo_original || null
        } 
    };
    
    
    
    //console.log(' finalFiles ' + finalFiles);    

           
    res.json({
      message: 'Record saved successfully',
      success: true,
      personId: personId,
      data: existingData[personId],
      files: finalFiles
    });
    console.log(' bye bye ');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});

console.log("/validlogin");
app.post('/validlogin',  async function (req, res) {
     console.log("Got a POST request for /validlogi");
   
    //var userData = req.body;
//    const { userApp,  password, login } = req.body;
    const { userApp,  password, login } = req.body;
    
    //const  userApp = req.body.userApp;
    //const  password = req.body.password;
    //const  login = req.body.login;
//console.log("userApp  :", userApp + ' ' + password + ' ' + login);

console.log("login " + login);
    
    try {
    // Read existing file (or start empty if not found)
    let existingData = {};
    let records = {};
    //if (fs.exists(filePath)) {
//      const fileContent = fs.readFileSync(filePath, 'utf-8');
//      records = JSON.parse(fileContent); 
      
      const fileContent = await fs.readFile(filePath, 'utf-8');
      records = JSON.parse(fileContent); 
      
      console.log("records x :", records);
//      existingData = JSON.parse(fileContent);
      //console.log("existingData :", existingData);
    //};
    //records = existingData;

    if (records.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (records.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(records)) {
          records = [records];
          existingData = records;
      }
    }
    else
    {
  //      console.log("user x " );
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(records)) {
        records = Object.entries(records).map(([key, value]) => ({
        user: key,   // preserve "user1", "user2", "user3"
        name: value.name,
        login: value.login,
        userId: value.userId,
        password: value.password,
        userApp: value.userApp,
        email: value.email,
        firstName: value.firstName,
        middleName: value.middleName,
        lastName: value.lastName,
        idPic: value.files?.fileImg || null
        
        //...value           // include the actual user fields
        }));
    //    console.log("user x1 " );
        existingData = records;
      }
   }
      

      
      
//                    const userData = {
//                        userApp: existingData.userApp, 
//                        userType: existingData.userType,
//                        login: login, 
//                        password: password,
//                        name: existingData.name,
//                        id: existingData.id,
//                        email: existingData.email,
//                        firstName: existingData.firstName,
//                        middleName: existingData.middleName,
//                        lastName: existingData.lastNameName
//                };

//console.log("user " + records["1"]);
//console.log("user "  + Object.entries(records["1"]));

    console.log("user " + existingData["2026-13500"].login + ' ' + existingData["2026-13500"].password + ' ' + existingData["2026-13500"].userApp + ' ');
//    //var user = existingData["user" + id];
    const matchLoginPwd = existingData.find(
                u => u.login === login &&
                    u.password === password &&
                    u.userApp === userApp
               ) || null;
  // console.log("matchLoginPwd ", matchLoginPwd);
    if (!matchLoginPwd)  {
     //  console.log( ' user1 not found error ');
      return res.status(404).json({success: false, message: `${login} - User login attempt failed. Try again.`});
    }
//    else
//    
//    console.log("user 1 : " + matchLoginPwd.login + " has successfully logged in." );
   
  // console.log("matchLoginPwd ", matchLoginPwd);
    res.json({
      message: 'Login successfully',
      success: true,
      userData: matchLoginPwd
      });
      console.log("bye bye");
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});



//console.log('app.listen');
app.listen(PORT, () => {
  console.log(`Live on http://192.168.1.148:${PORT}`);
  //console.log(`Home http://localhost:${PORT}`);
  //console.log(`UseTheApp http://localhost:${PORT}/UseTheApp/frontend/`);
  //console.log(`Live on http://localhost:${PORT}/PostItApp/frontend/`);

  
});

console.log('app.listen');
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0))
  });
  