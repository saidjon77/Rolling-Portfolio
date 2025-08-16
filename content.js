"use strict"
let productID = localStorage.getItem('id')
let container = document.querySelector('.container')
let main = document.querySelector('main')

const data = [
    {
        "id": 1,
        "name": "3D Soft Curves",
        "price": "85",
        "img": "images/Rectangle 11.png",
        "author": "images/Ellipse 3.png",
        "authorName": "Esther Howard"
    },
    {
        "id": 2,
        "name": "The mystery of the",
        "price": "24",
        "img": "images-2/rehdcsdbcadc.png",
        "author": "images-2/Ellipse 3.png",
        "authorName": "Jenny Wilson"
    },
    {
        "id": 3,
        "name": "Pink Cloud 🌥",
        "price": "30",
        "img": "images-2/Rectangle 11.png",
        "author": "images-2/gfhdyrhd.png",
        "authorName": "Floyd Miles"
    },
    {
        "id": 4,
        "name": "3D Ethereum",
        "price": "12",
        "img": "images-2/gdhfyhfsdkvvmv.png",
        "author": "images-2/gfhdrtgdtegs.png",
        "authorName": "Jane Cooper"
    }

]

function read() {
    let box = document.createElement('div')
    box.classList.add('box')
    box.innerHTML = `
                <div class="img">
                    <img src="${data[productID - 1].img}" alt="">
                </div>
                <div class="box-name-img-name-price">
                    <div class="box-name">
                        <h2 style="margin-left: 15px;">${data[productID - 1].name}</h2>
                    </div>
                    <div class="box-name-img-price">
                        <div class="img-name">
                            <img src="${data[productID - 1].author}" alt="">
                            <h6 style="color: gray;">${data[productID - 1].authorName}</h6>
                        </div>
                        <div class="price-by">
                            <h6 style="color: gray; font-weight: bold;">Current Bid</h6>
                            <div class="price-shop">
                                <h5>${data[productID - 1].price} $</h5>
                            </div>
                        </div>
                    </div>
                    <button><i class="fa-solid fa-bag-shopping"></i> Buy Now</button>
                </div>
    `;
    main.appendChild(box)
}
read()