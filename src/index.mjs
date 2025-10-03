import express, { response } from 'express';
import { parse } from 'path';
import send from 'send';

const app = express();
const port = 3000;
const pengguna = [
        {id: 1 , name:"Dastan",device: "Mobile"},
        {id: 2 , name:"Afton" ,device: "PC"},
        {id: 3 , name:"Hasan" ,device: "Tablet"}];

const player = [{
    name: "Bryan" , energy: 34, HP: 200   },
    {item: ["sword", "food", "pickaxe"]},
]

const produk = [
        {menu: 1, 
        product:["ayam geprek", "Mie ayam", "Nasi goreng Spesial"],
        total: "Rp"+20000},
        {menu: 2, drink:["Mineral", "Ice tea", "Orange Juice"],
            total: "Rp"+10000}
    ];

const char = [
    {hero: 1, marksman:['miya', 'wanwan', 'iritel', 'brody'], lane: "marksman"}, 
    {hero: 2, fighter:['alucard', 'dyroth', 'Xborg', 'thamuz'], lane: "fighter"}
];


app.get("/", (req, res) =>{ //response arau respon
    res.status(200).send("Hello World")
});

app.get("/api/users", (req, res) =>{
    res.send(pengguna);
});

app.get("/api/users/:id", (req, res) =>{
    console.log(req.params);
    const parseId = parseInt(req.params.id);
    console.log(parseId);
    if(isNaN(parseId)) return res.status(400).send({msg: "Permintaan buruk. Invalid ID"});

    const findUser = pengguna.find((user) => user.id === parseId);
    if(!findUser) return res.send("Id " +parseId +" Tidak ditemukan");
    return res.send(findUser);
});


app.get("/api/products", (req,res) =>{
    res.send(produk);
});

app.get("/api/products/:menu" , (req,res) =>{
    console.log(req.params);
    const konversi = parseInt(req.params.menu);
    console.log(konversi);

    if(isNaN(konversi)){
        return res.status(400).send({pesan: "Nama Tidak Terdaftar Dalam Server"});
    }
    const cariMenu = produk.find((menu) => menu.menu === konversi);
    if(!cariMenu){
        return res.send("Menu no "+konversi +" Tidak Tersedia");
    }
    return res.send(cariMenu);
});


app.get("/api/hero", (req,res) =>{
    res.send(char);
});

app.get("/api/hero/:hero" , (req, res) =>{
    console.log(req.params);
    const konversi = parseInt(req.params.hero);
    console.log(konversi);
    if(isNaN(konversi)){
        return res.status(404).send({pesan:"Invalid Id | Tolong isi dengan angka "});
    } 
    const cariKarakter = char.find((heero) => heero.hero === konversi);
    if(!cariKarakter){
        return res.send("Hero nomor "+konversi + " Tidak Tersedia");
    }
    return res.send(cariKarakter);


});

app.listen(port, () => {
    console.log(`Running on port ${port}`);
});
