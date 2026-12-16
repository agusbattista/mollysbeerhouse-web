import { describe, beforeEach, afterEach, test, expect, jest } from '@jest/globals';
import Copyright from '../scripts/Copyright.js';

const HTML_NECESARIO = `
  <footer>
    <p>&copy; <span id="anios-copyright">2024</span> MOLLY'S Beer House.</p>
  </footer>
`;

const textoAnios = () => document.querySelector('#anios-copyright').textContent;

describe('Copyright', () => {
  beforeEach(() => {
    document.body.innerHTML = HTML_NECESARIO;
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Agrega el año actual al año de inicio a partir de la fecha del sistema', () => {
    jest.setSystemTime(new Date(2027, 5, 15));
    const copyright = new Copyright();
    copyright.actualizarAnio();
    expect(textoAnios()).toBe('2024-2027');
    jest.setSystemTime(new Date(2031, 0, 1));
    copyright.actualizarAnio();
    expect(textoAnios()).toBe('2024-2031');
  });

  test('Si el año actual es el de inicio, no agrega rango', () => {
    jest.setSystemTime(new Date(2024, 5, 15));
    const copyright = new Copyright();
    copyright.actualizarAnio();
    expect(textoAnios()).toBe('2024');
  });

  test('Llamarlo más de una vez no duplica el año', () => {
    jest.setSystemTime(new Date(2027, 5, 15));
    const copyright = new Copyright();
    copyright.actualizarAnio();
    copyright.actualizarAnio();
    expect(textoAnios()).toBe('2024-2027');
  });

  test('No falla si el elemento del año no existe', () => {
    document.body.innerHTML = '<footer></footer>';
    const copyright = new Copyright();
    expect(() => copyright.actualizarAnio()).not.toThrow();
  });
});
