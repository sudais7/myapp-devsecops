const express = require('express');
const app = express();
app.get('/', (req,res)=>{
  res.send("DevSecOps Pipeline Working");
});
app.listen(3000);
