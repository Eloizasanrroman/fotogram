const video = document.getElementById("camera")
const photos = document.getElementById("photos")
const flash = document.getElementById("flash")



async function detectarRosto() {

    const face = await faceapi
    .detectSingleFace(
        video,
        new faceapi.TinyFaceDetectorOptions()
    )
    .withFaceLandmarks()

    return face
}




async function startcamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: true
        })

        video.srcObject = stream

        video.onloadedmetadata = () => {
            video.play()
        }

    } catch(error) {
        alert(
            "Erro ao acessar câmera: " + error.message
        )
    }
}




async function capturarPhoto(efeito) {
    flash.classList.add("ativo")
    setTimeout(() => {
        flash.classList.remove("ativo")
    }, 150)

    const photo = document.createElement('canvas')

    photo.width = video.videoWidth
    photo.height = video.videoHeight

    const context = photo.getContext('2d')

    context.translate(photo.width, 0)
    context.scale(-1, 1)

    switch(efeito) {
        case 'cinza':
            context.filter = 'grayscale(100%)'
            break

        case 'antiga':
            context.filter = 'sepia(100%)'
            break

        case 'desfoque':
            context.filter = 'blur(3px)'
            break

        case 'brilho':
            context.filter = 'brightness(150%)'
            break

        case 'saturacao':
            context.filter = 'saturate(200%)'
            break

        case 'opacity':
            context.filter = 'opacity(50%)'
            break

        case 'inverter':
            context.scale(1, -1)
            context.translate(0, -photo.height)
            break
    }

    context.drawImage(
        video,
        0,
        0,
        photo.width,
        photo.height
    )

    if(
        efeito === 'chapeu' ||
        efeito === 'oculos' ||
        efeito === 'laco' ||
        efeito === 'coroa' || 
        efeito === 'coelho'
    ){

        const rosto = await detectarRosto()

        if(rosto){

            const box = rosto.detection.box

            const img = new Image()

            if(efeito === 'chapeu'){
                img.src = "img/chapeu.png"
            }

            if(efeito === 'oculos'){
                img.src = "img/oculos.png"
            }

            if(efeito === 'laco'){
                img.src = "img/laco.png"
            }

            if(efeito === 'coroa'){
                img.src = "img/coroa.png"
            }
            if(efeito === 'coelho'){
                img.src = "img/coelho.png"
            }

            await new Promise(resolve=>{
                img.onload = resolve
            })

            if(efeito === 'chapeu'){

                context.drawImage(
                    img,
                    box.x - 90,
                    box.y - 130,
                    box.width + 180,
                    230
                )

            }

            if(efeito === 'oculos'){

                context.drawImage(
                    img,
                    box.x - 150,
                    box.y - 20,
                    box.width + 300,
                    220
                )

            }

            if(efeito === 'laco'){
                context.drawImage(
                    img,
                    box.x + box.width - 110,
                    box.y - 80,
                    120,
                    120
                )
            }


            if(efeito === 'coroa'){
                context.drawImage(
                    img,
                    box.x - 30,
                    box.y - 150,
                    box.width + 60,
                    180
                )
            }


            if(efeito === 'coelho'){
                context.drawImage(
                    img,
                    box.x - 60,
                    box.y - 220,
                    box.width + 120,
                    260
                )
            }


        }
    }

    photos.appendChild(photo)
}






async function carregarModelos() {
    await faceapi.nets.tinyFaceDetector.loadFromUri('./models')

    await faceapi.nets.faceLandmark68Net.loadFromUri('./models')

    console.log("Modelos carregados")
}





async function iniciar() {
    await carregarModelos()
    await startcamera()
}

iniciar()