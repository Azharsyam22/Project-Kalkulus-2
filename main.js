const map = document.querySelector("svg");
const countries = document.querySelectorAll("path");
const sidePanel = document.querySelector(".side-panel");
const container = document.querySelector(".side-panel.container");
const closeBtn = document.querySelector(".close-btn");
const loading = document.querySelector(".loading");
const zoomInBtn = document.querySelector(".zoom-in");
const zoomOutBtn = document.querySelector(".zoom-out");
const zoomValueOutput = document.querySelector(".zoom-value");

const countryNameOutput = document.querySelector(".country-name");
const countryFlagOutput = document.querySelector(".country-flag");
const cityOutput = document.querySelector(".city");
const areaOutput = document.querySelector(".area");
const currencyOutput = document.querySelector(".currency");
const languagesOutput = document.querySelector(".languages");

countries.forEach(country => {
    country.addEventListener("mouseenter", function () {
        const classList = [...this.classList].join('.');
        const selector = '.' + classList;
        document.querySelectorAll(selector).forEach(el => el.style.fill = "#c99aff");
    });

    country.addEventListener("mouseout", function () {
        const classList = [...this.classList].join('.');
        const selector = '.' + classList;
        document.querySelectorAll(selector).forEach(el => el.style.fill = "#443d4b");
    });

    country.addEventListener("click", function (e) {
        loading.innerText = "Loading...";
        container.classList.add("hide");
        loading.classList.remove("hide");

        let clickedCountryName = e.target.getAttribute("name") || e.target.classList.value;

        countries.forEach(c => {
            c.style.stroke = "#dcbfff";
            c.style.strokeWidth = "1";
        });
        e.target.style.stroke = "#ffffff";
        e.target.style.strokeWidth = "3";

        sidePanel.classList.add("side-panel-open");

        fetch(`https://restcountries.com/v3.1/name/${clickedCountryName}?fullText=true`)
            .then(response => {
                if (!response.ok) throw new Error('Network response was not ok');
                return response.json();
            })
            .then(data => {
                const countryData = data[0];
                setTimeout(() => {
                    countryNameOutput.innerText = countryData.name.common;
                    countryFlagOutput.src = countryData.flags.png;
                    cityOutput.innerText = countryData.capital;

                    areaOutput.innerHTML = `${countryData.area.toLocaleString('de-DE')} km<sup>2</sup>`;

                    currencyOutput.innerHTML = "";
                    Object.values(countryData.currencies || {}).forEach(cur => {
                        currencyOutput.innerHTML += `<li>${cur.name}</li>`;
                    });

                    languagesOutput.innerHTML = "";
                    Object.values(countryData.languages || {}).forEach(lang => {
                        languagesOutput.innerHTML += `<li>${lang}</li>`;
                    });

                    countryFlagOutput.onload = () => {
                        container.classList.remove("hide");
                        loading.classList.add("hide");
                    
                        const wrapper = document.getElementById("penjelasan-wrapper");
                        wrapper.innerHTML = "";
                    
                        const anchor = document.createElement("a");
                        anchor.href = `pages/${countryData.name.common.toLowerCase().replace(/\s+/g, '-')}.html`;
                        anchor.target = "_self"; 
                    
                        const button = document.createElement("button");
                        button.className = "penjelasan-btn";
                        button.innerHTML = "<i>Penjelasan</i>";
                    
                        anchor.appendChild(button);
                        wrapper.appendChild(anchor);
                    };
                    
                }, 500);
            })
            .catch(error => {
                loading.innerText = "No data to show for selected country";
                console.error("Fetch error:", error);
            });
    });
});

closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("side-panel-open");
});

let zoomValue = 100;
zoomOutBtn.disabled = true;

zoomInBtn.addEventListener("click", () => {
    zoomValue += 100;
    zoomInBtn.disabled = zoomValue >= 500;
    zoomOutBtn.disabled = false;
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});

zoomOutBtn.addEventListener("click", () => {
    zoomValue -= 100;
    zoomOutBtn.disabled = zoomValue <= 100;
    zoomInBtn.disabled = false;
    map.style.width = zoomValue + "vw";
    map.style.height = zoomValue + "vh";
    zoomValueOutput.innerText = zoomValue + "%";
});

