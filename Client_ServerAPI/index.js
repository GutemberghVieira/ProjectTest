require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");
const express = require("express");
const router = require("./Cadastro&Login");

const app = express();
app.use(cors());

mongoose.set("strictQuery",false);

app.use(express.json());
app.use("/api",router);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Conectado ao MongoDB Com sucesso! "))
.catch(err => console.log(`Erro ao se conectar com MongoDB ${err}`));

app.use((err,req,res,next) => {

if(err.name === "VaidationError")
{
const mensagem = Object.values(err.error).map(v => v.message);
return res.status(404).json({mensagem});	
}

console.error(err.stack);
res.status(500).json({sysErr:"Erro no Sistema tente novamente mais tarde"})
})

app.listen(process.env.PORT, () => console.log(`porta aberta em http://localhost:${process.env.PORT}`));


