
import './estilos.css';

const convertirCodigo = () => {
    const codigoJava = document.getElementById('CodigoJava').value.trim();

    if (!codigoJava) {
        alert('El campo no puede estar vacío. Por favor, ingrese código Java.');
        return;
    }

    if (!codigoJava.includes(';')) {
        alert('El código ingresado no parece ser válido. Asegúrese de incluir instrucciones terminadas con ";".');
        return;
    }

    let codigoJS = codigoJava;

    // Convertir declaración de clase
    codigoJS = codigoJS.replace(
        /\bpublic\s+class\s+(\w+)/g,
        'class $1'
    );

    // Convertir método principal
    codigoJS = codigoJS.replace(
        /\bpublic\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*\w+\s*\)/g,
        'static main(args)'
    );

    // Convertir arreglos
    codigoJS = codigoJS.replace(
        /\b(int|float|double|boolean|String)\s*\[\s*\]\s*(\w+)\s*=\s*\{([^}]*)\}\s*;/g,
        'const $2 = [$3];'
    );

    // Convertir impresión en pantalla
    codigoJS = codigoJS.replace(
        /System\.out\.println\s*\((.*?)\)\s*;/g,
        'console.log($1);'
    );

    codigoJS = codigoJS.replace(
        /System\.out\.print\s*\((.*?)\)\s*;/g,
        'console.log($1);'
    );

    // Convertir variables
    codigoJS = codigoJS.replace(
        /\b(int|float|double|boolean|String|char)\s+(\w+)\s*=/g,
        'let $2 ='
    );

    // Convertir métodos públicos y privados
    codigoJS = codigoJS.replace(
        /\b(public|private|protected)\s+static\s+(void|int|float|double|boolean|String)\s+(\w+)\s*\(([^)]*)\)/g,
        'static $3($4)'
    );

    // Eliminar tipos de datos de los parámetros
    codigoJS = codigoJS.replace(
        /\b(int|float|double|boolean|String|char)\s+(\w+)(?=\s*[,)\]])/g,
        '$2'
    );

    // Convertir catch
    codigoJS = codigoJS.replace(
        /catch\s*\(\s*(Exception|RuntimeException|IOException)\s+(\w+)\s*\)/g,
        'catch ($2)'
    );

    // Eliminar modificadores de acceso restantes
    codigoJS = codigoJS.replace(
        /\b(public|private|protected)\s+/g,
        ''
    );

    // Mostrar resultado
    document.getElementById('ResultadoJS').textContent = codigoJS;
};

// Pegar código desde el portapapeles
const pegarTexto = async () => {
    try {
        const texto = await navigator.clipboard.readText();
        document.getElementById('CodigoJava').value = texto;
    } catch (error) {
        alert(`Error al acceder al portapapeles: ${error.message}`);
    }
};

// Copiar código convertido
const copiarTexto = async () => {
    try {
        const texto = document.getElementById('ResultadoJS').textContent;

        if (!texto.trim()) {
            alert('No hay código para copiar.');
            return;
        }

        await navigator.clipboard.writeText(texto);

        const alerta = document.getElementById('alertaTexto');
        alerta.style.display = 'block';

        setTimeout(() => {
            alerta.style.display = 'none';
        }, 2000);

    } catch (error) {
        alert(`Error al copiar al portapapeles: ${error.message}`);
    }
};

// Limpiar campos
const limpiarCampos = () => {
    document.getElementById('CodigoJava').value = '';
    document.getElementById('ResultadoJS').textContent = '';
    document.getElementById('alertaTexto').style.display = 'none';
};

// Eventos de los botones
document.getElementById('convertirCodigo').addEventListener('click', convertirCodigo);
document.getElementById('pegarTexto').addEventListener('click', pegarTexto);
document.getElementById('copiarTexto').addEventListener('click', copiarTexto);
document.getElementById('limpiarCampos').addEventListener('click', limpiarCampos);
