import { series } from "./data.js";
import { Serie } from "./serie.js";

const seriesTbody: HTMLElement = document.getElementById('series')!;

function cargarSeriesEnTabla(listaSeries: Serie[]): void {
    listaSeries.forEach((s: Serie) => {
        let trElement: HTMLElement = document.createElement("tr");
        trElement.innerHTML = `<td>${s.id}</td>   
                            <td><a href="#" class="serie-link" data-serie-id="${s.id}">${s.name}</a></td>
                            <td>${s.channel}</td>
                            <td>${s.seasons}</td>`;
        seriesTbody.appendChild(trElement);
    });
    agregarFilaPromedio(listaSeries);
    agregarEventListeners();
    
    if (listaSeries.length > 0) {
        mostrarDetalleSerie(listaSeries[0]!.id);
    }
}

function agregarEventListeners(): void {
    const serieLinks: NodeListOf<Element> = document.querySelectorAll('.serie-link');
    serieLinks.forEach((link: Element) => {
        link.addEventListener('click', (e: Event) => {
            e.preventDefault();
            const target = e.target as HTMLElement;
            const serieIdStr: string | null = target.getAttribute('data-serie-id');
            if (serieIdStr) {
                const serieId: number = parseInt(serieIdStr);
                mostrarDetalleSerie(serieId);
            }
        });
    });
}

function mostrarDetalleSerie(id: number): void {
    const serie: Serie | undefined = series.find((s: Serie) => s.id === id);
    if (!serie) return;

    const detailImage: HTMLImageElement = document.getElementById('detailImage') as HTMLImageElement;
    const detailTitle: HTMLElement = document.getElementById('detailTitle')!;
    const detailDescription: HTMLElement = document.getElementById('detailDescription')!;
    const detailLink: HTMLAnchorElement = document.getElementById('detailLink') as HTMLAnchorElement;

    detailImage.src = serie.imagen;
    detailImage.alt = serie.name;
    detailTitle.textContent = serie.name;
    detailDescription.textContent = serie.description;
    detailLink.href = serie.link;
    detailLink.textContent = serie.link;
}

function agregarFilaPromedio(listaSeries: Serie[]): void {
    const promedio: number = calcularPromedioTemporadas(listaSeries);
    
    let trPromedio: HTMLElement = document.createElement("tr");
    trPromedio.className = "filaProm";
    trPromedio.innerHTML = `<td colspan="3">Seasons average:</td>
                            <td>${promedio}</td>`;
    seriesTbody.appendChild(trPromedio);
}

function calcularPromedioTemporadas(listaSeries: Serie[]): number {
    const total: number = listaSeries.reduce((sum: number, s: Serie) => sum + s.seasons, 0);
    return total / listaSeries.length;
}

cargarSeriesEnTabla(series);