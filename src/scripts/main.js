import { series } from "./data.js";
import { Serie } from "./serie.js";
var seriesTbody = document.getElementById('series');
function cargarSeriesEnTabla(listaSeries) {
    listaSeries.forEach(function (s) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(s.id, "</td>   \n                            <td><a href=\"#\" class=\"serie-link\" data-serie-id=\"").concat(s.id, "\">").concat(s.name, "</a></td>\n                            <td>").concat(s.channel, "</td>\n                            <td>").concat(s.seasons, "</td>");
        seriesTbody.appendChild(trElement);
    });
    agregarFilaPromedio(listaSeries);
    agregarEventListeners();
    if (listaSeries.length > 0) {
        mostrarDetalleSerie(listaSeries[0].id);
    }
}
function agregarEventListeners() {
    var serieLinks = document.querySelectorAll('.serie-link');
    serieLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var target = e.target;
            var serieIdStr = target.getAttribute('data-serie-id');
            if (serieIdStr) {
                var serieId = parseInt(serieIdStr);
                mostrarDetalleSerie(serieId);
            }
        });
    });
}
function mostrarDetalleSerie(id) {
    var serie = series.find(function (s) { return s.id === id; });
    if (!serie)
        return;
    var detailImage = document.getElementById('detailImage');
    var detailTitle = document.getElementById('detailTitle');
    var detailDescription = document.getElementById('detailDescription');
    var detailLink = document.getElementById('detailLink');
    detailImage.src = serie.imagen;
    detailImage.alt = serie.name;
    detailTitle.textContent = serie.name;
    detailDescription.textContent = serie.description;
    detailLink.href = serie.link;
    detailLink.textContent = serie.link;
}
function agregarFilaPromedio(listaSeries) {
    var promedio = calcularPromedioTemporadas(listaSeries);
    var trPromedio = document.createElement("tr");
    trPromedio.className = "filaProm";
    trPromedio.innerHTML = "<td colspan=\"3\">Seasons average:</td>\n                            <td>".concat(promedio, "</td>");
    seriesTbody.appendChild(trPromedio);
}
function calcularPromedioTemporadas(listaSeries) {
    var total = listaSeries.reduce(function (sum, s) { return sum + s.seasons; }, 0);
    return total / listaSeries.length;
}
cargarSeriesEnTabla(series);
//# sourceMappingURL=main.js.map