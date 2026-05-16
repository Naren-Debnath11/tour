const pricePerNight = Number(document.body.dataset.price);
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const daysInput = document.getElementById("days");
const totalPriceInput = document.getElementById("totalPrice");

const hiddenPrice = document.getElementById("hiddenPrice");

function calculatePrice(){

    const pricePerNight =
        Number(document.body.dataset.price);

    const inDate = new Date(checkIn.value);
    const outDate = new Date(checkOut.value);

    if(checkIn.value && checkOut.value){

        const timeDiff = outDate - inDate;

        const days = timeDiff / (1000 * 60 * 60 * 24);

        if(days > 0){

            daysInput.value = days;

            const total = days * pricePerNight;

            totalPriceInput.value =
                "₹ " + total.toLocaleString("en-IN");

            hiddenPrice.value = total;

        }else{

            daysInput.value = "";
            totalPriceInput.value = "";

        }

    }

}

checkIn.addEventListener("change", calculatePrice);
checkOut.addEventListener("change", calculatePrice);