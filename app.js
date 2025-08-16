"use strict"
let boxes = document.getElementsByClassName('live-auction-boxes')[0]
let boxes2 = document.getElementsByClassName('live-featured-boxes')[0]
let input = document.querySelector('.search')
let modal = document.querySelector('.modal')
let close = document.querySelector('.fa-xmark')
let shopping = document.querySelector('.fa-cart-shopping')
let cart = document.querySelector('.cart-box')

shopping.addEventListener("click", () => {
    modal.classList.add('active')
})
close.addEventListener("click", () => {
    modal.classList.remove('active')
})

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

const data2 = [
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
    },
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
    },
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

async function Api() {
    let responce = await fetch(`http://localhost:3000/data  `)
    let data = await responce.json()
    read(data)
}

function read(images) {
    boxes.innerHTML = "";
    images.forEach(items => {
        let box = document.createElement('a')
        box.href = `content.html?id=${items.id}`
        box.classList.add('box')
        box.innerHTML = `
                        <div class="img">
                            <img src="${items.img}" alt="">
                        </div>
                        <div class="box-name">
                            <h2 style="margin-left: 15px;">${items.name}</h2>
                        </div>
                        <div class="box-name-img-price">
                            <div class="img-name">
                                <img src="${items.author}" alt="">
                                <h6 style="color: gray;">${items.authorName}</h6>
                            </div>
                            <div class="price-by">
                                <h6 style="color: gray; font-weight: bold;">Current Bid</h6>
                                <div class="price-shop">
                                    <h5>${items.price} $</h5>
                                    <i class="fa-solid fa-bag-shopping"></i>
                                </div>
                            </div>
                        </div>
    `;
        boxes.appendChild(box)
        box.addEventListener('click', () => {
            localStorage.setItem('id', items.id)
        })
    })
}
read(data);
// watch data2 undefined network :(
function watch() {
    boxes2.innerHTML = ''
    data2.forEach(items => {
        let box = document.createElement('a')
        box.href = `content.html?id=${items.id}`
        box.classList.add('box')
        box.innerHTML = `
                    <div class="img">
                            <img src="${items.img}" alt="">
                        </div>
                        <div class="box-name">
                            <h2 style="margin-left: 15px;">${items.name}</h2>
                        </div>
                        <div class="box-name-img-price">
                            <div class="img-name">
                                <img src="${items.author}" alt="">
                                <h6 style="color: gray;">${items.authorName}</h6>
                            </div>
                            <div class="price-by">
                                <h6 style="color: gray; font-weight: bold;">Current Bid</h6>
                                <div class="price-shop">
                                    <h5>${items.price} $</h5>
                                    <i class="fa-solid fa-bag-shopping"></i>
                                </div>
                            </div>
                        </div>
    `;
        box.addEventListener('click', () => {
            localStorage.setItem('id', items.id)
        })
        boxes2.appendChild(box)
    })
}
watch()

input.addEventListener('input', async () => {
    let responce = await fetch(`http://localhost:3000/data`)
    let data = await responce.json()
    let result = data.filter(items => items.name.toLowerCase().includes(input.value.toLowerCase().trim()))
    read(result)
})

