$(function(){
    $("body").css({"overflow":"hidden"})
    // AddEventListener
    window.addEventListener("message", function(event){
        let data = event.data;

        if (data.inVeh) {
            $("#statusHud").css({"left": "16vw"})
        } else {
            $("#statusHud").css({"left": "0vw"})
        }

        if (data.whenUse) {
            if (Math.round(data.health) > 50) {
                $("#health").hide(300)
            } else if (Math.round(data.health) < 50) {
                $("#health").show(300)
            }
            if (Math.round(data.shield) > 50) {
                $("#shield").show(300)
            } else if (Math.round(data.shield) < 50) {
                $("#shield").hide(300)
            }
            if (Math.round(data.hunger) > 50) {
                $("#hunger").hide(300)
            } else if (Math.round(data.hunger) < 50) {
                $("#hunger").show(300)
            }
            if (Math.round(data.thirst) > 50) {
                $("#thirst").hide(300)
            } else if (Math.round(data.thirst) < 50) {
                $("#thirst").show(300)
            }
        }

        $("#healthBar").css({"height": Math.round(data.health) + "%"});
        $("#shieldBar").css({"height": Math.round(data.shield) + "%"});
        $("#hungerBar").css({"height": Math.round(data.hunger) + "%"});
        $("#thirstBar").css({"height": Math.round(data.thirst) + "%"});
    })
})