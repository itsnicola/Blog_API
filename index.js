const { MongoClient } = require('mongodb');


async function startUp() {
    // Replace the uri string with your connection string
    const uri = 'mongodb+srv://prod:testPass@mydeployment.l3fcxkf.mongodb.net/?appName=myDeployment ';
    const client = new MongoClient(uri);

    const database = client.db('blog_comments');
    const comments = database.collection('comments');
    
    getComments(comments);

//   try {

//     // Queries for the comment from user Jane
//     const query = { username: 'Jane' };
//     const comment = await comments.findOne(query);

//     console.log(comment);
//   } finally {
//     await client.close();
//   }
}

startUp().catch(console.dir);

async function getComments(comments) {
    
    const commentList = await comments.find();
    for await (const comment of commentList) {
        console.log(comment);
    }
    // console.log(commentList);
}

async function createComment(comment) {
    // TODO: validation needed. Typescript?
    return comments.insertOne(comment);
}

