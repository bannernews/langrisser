// soldDat.length  -  колл-во всех солдат
// soldDat[0].length  -  колл-во элементов у солдат
// 0 - имя героя, 1 - англ имя героя, 2 - фракция, 3 - ранг, 4 - ковка, 5 - СП, 6 - часть

function renderHeroesMob(dataArray) {
    var sd = document.getElementById('heroes_data_mob');
    var htmlParts = [];

    for (var i = 1; i < dataArray.length; i++) {
        var hero = dataArray[i];
        var name = hero[0];
        var fact = hero[2].split(",");
        var f2 = fact[0] !== "" ? "her " + fact.join(" ") : "her";
        var hreff = ('hero_mob.html?name=' + name).replace(/ /g, "%20");
        var fontSize = (name === 'Трансцендентный' || name === 'Повелительница ледяной бездны') ? '8px' : '9px';

        htmlParts.push(
            '<div description="' + name + '" class="' + f2 + ' ' + hero[3] + ' ' + hero[4] + ' ' + hero[5] + ' ' + hero[6] + '" style="display:block;height:80px;width:69px;float:left;">' +
                '<div class="imgglow" style="display:block;">' +
                    '<a href="' + hreff + '">' +
                        '<img loading="lazy" style="cursor:pointer;" height="60px" src="images/head/' + name + '.png" title="' + name + '">' +
                    '</a>' +
                '</div>' +
                '<div style="white-space:normal;font-size:' + fontSize + ';width:60px;text-align:center;margin-top:-5px;">' + name + '</div>' +
            '</div>'
        );
    }

    sd.innerHTML = htmlParts.join('');
}

function heroesView() { renderHeroesMob(heroesDat); }
function heroesView2() { renderHeroesMob(heroesDat2); }
