class Copyright {
  #anios;
  #anioInicio;
  constructor(selector = "#anios-copyright") {
    this.#anios = document.querySelector(selector);
    // El HTML trae solo el año de inicio: es el texto que se ve si JS no carga
    this.#anioInicio = parseInt(this.#anios?.textContent, 10);
  }

  actualizarAnio = () => {
    if (!this.#anios) return;
    const anioActual = new Date().getFullYear();
    this.#anios.textContent =
      anioActual > this.#anioInicio
        ? `${this.#anioInicio}-${anioActual}`
        : `${this.#anioInicio}`;
  };
}

export default Copyright;
