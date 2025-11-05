CreateThread(function()
    while true do
        local s = 1000;
        local ESX = exports["es_extended"]:getSharedObject()

        TriggerEvent('esx_status:getStatus', 'hunger', function(status) 
            hunger = status.val / 10000 
        end)
        TriggerEvent('esx_status:getStatus', 'thirst', function(status) 
            thirst = status.val / 10000 
        end)

        SendNUIMessage({
            action  = ("updateStatusHUD");
            health  = (GetEntityHealth(PlayerPedId()) - 100);
            shield  = (GetPedArmour(PlayerPedId()));
            hunger  = (hunger);
            thirst  = (thirst);
        })

        if IsPedInAnyVehicle(PlayerPedId()) then
            SendNUIMessage({inVeh = true})
            DisplayRadar(true)
        else
            SendNUIMessage({inVeh = false})
            DisplayRadar(false)
        end

        Wait(s)
    end
end)