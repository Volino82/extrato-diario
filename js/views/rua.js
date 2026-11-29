import { iniciarRua } from '../core/estado.js';

export function montar(container, diaId) {
    const formulario = container.querySelector('form');
    if (!formulario) return;

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const dados = new FormData(formulario);

        const rua = iniciarRua({
            diaId,
            agenteRua: dados.get('agenteRua').trim(),
            logradouro: dados.get('logradouro').trim(),
            cep: dados.get('cep').trim(),
            coordInicio: dados.get('coordinicio').trim(),
            coordFim: dados.get('coordfim').trim()
        });

        if (!rua) {
            console.log('Não foi possível salvar a rua.');
            return;
        }

        window.location.hash = `#/visita/${rua.id}`;
    })
}