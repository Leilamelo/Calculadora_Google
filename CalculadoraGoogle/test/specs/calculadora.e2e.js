const { expect, browser } = require('@wdio/globals');
const dadosFatorial = require('../fixtures/fatorial.json');
const dadosPotencia = require('../fixtures/potencia.json');
const dadosPercentual = require('../fixtures/percentual.json');
const dadosRaizQuadrada = require('../fixtures/raizQuadrada.json');

let driver;

async function digitarNumero(numero) {
    const digitos = numero.toString().split('');
    for (const digito of digitos) {
        if (digito === '.') {
            await driver.$('~point').click();
        } else {
            await driver.$(`id:com.android.calculator2:id/digit_${digito}`).click();
        }
    }
}

describe('Calculadora - Todas as Operações', () => {
    before(async () => {
        driver = browser;
        await driver.pause(1500);
        const num1 = await driver.$("id:com.android.calculator2:id/digit_1");
        await num1.waitForDisplayed();
    });

    // FATORIAL
    describe('Fatorial', () => {
        dadosFatorial.forEach(({ primeiroNum, segundoNum, operador, resultadoEsperado }) => {
            it(`Calcular ${primeiroNum} ${operador} ${segundoNum}! = ${resultadoEsperado}`, async () => {
                await digitarNumero(primeiroNum);
                if (operador === '*') await driver.$("~multiply").click();
                if (operador === '+') await driver.$("~plus").click();
                await digitarNumero(segundoNum);

                await driver.$('~Advanced operations').click();
                await driver.$('~factorial').click();
                await driver.executeScript("mobile: pressKey", [{ "keycode": 4 }]);
                await driver.$('~equals').click();

                const resultado = await driver.$('id:com.android.calculator2:id/result').getText();
                expect(parseFloat(resultado.replace(',', '.'))).toBe(resultadoEsperado);

                await driver.$('accessibility id:clear').click();
            });
        });
    });

    // POTÊNCIA
    describe('Potência', () => {
        dadosPotencia.forEach(({ base, expoente, resultadoEsperado }) => {
            it(`Calcular ${base} ^ ${expoente} = ${resultadoEsperado}`, async () => {
                await digitarNumero(base);
                await driver.$('~Advanced operations').click();
                await driver.$('~power').click();
                await driver.executeScript("mobile: pressKey", [{ "keycode": 4 }]);
                await digitarNumero(expoente);

                await driver.$('~equals').click();
                const resultado = await driver.$('id:com.android.calculator2:id/result').getText();
                expect(parseFloat(resultado)).toBe(resultadoEsperado);

                await driver.$('accessibility id:clear').click();

            });
        });
    });

    // PERCENTUAL
    describe('Percentual', () => {
        dadosPercentual.forEach(({ valor, percentual, resultadoEsperado }) => {
            it(`Calcular ${valor} - ${percentual}% = ${resultadoEsperado}`, async () => {
                await digitarNumero(valor);
                await driver.$('~minus').click();
                await digitarNumero(percentual);

                await driver.$('~Advanced operations').click();
                await driver.$('~percent').click();
                await driver.executeScript("mobile: pressKey", [{ "keycode": 4 }]);
                await driver.$('~equals').click();

                const resultado = await driver.$('id:com.android.calculator2:id/result').getText();
                expect(parseFloat(resultado)).toBe(resultadoEsperado);
                await driver.$('accessibility id:clear').click();

            });
        });
    });

    // RAIZ QUADRADA
    describe('Raiz Quadrada', () => {
        dadosRaizQuadrada.forEach(({ valor, resultadoEsperado }) => {
            it(`Calcular √${valor} = ${resultadoEsperado}`, async () => {
                await driver.$('~Advanced operations').click();
                await driver.$('~square root').click();
                await driver.executeScript("mobile: pressKey", [{ "keycode": 4 }]);
                await digitarNumero(valor);

                await driver.$('~equals').click();
                const resultado = await driver.$('id:com.android.calculator2:id/result').getText();
                expect(parseFloat(resultado)).toBe(resultadoEsperado);

                await driver.$('accessibility id:clear').click();
            });
        });
    });
    after(async () => {
        await driver.terminateApp('com.android.calculator2'); // fecha o app ao final
    });
});
