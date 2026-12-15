import express from 'express';

const app = express();

app.get('/data', (req, res) => {
    const dummyData = {
        name: 'John Doe',
        age: 30,
        email: 'Johndeo@gmail.com'
    };
    // Allow requests from any origin : setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173').json({data: dummyData}); 
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
})