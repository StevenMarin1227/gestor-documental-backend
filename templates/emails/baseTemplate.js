/**
 * Plantilla base para todos los correos del sistema.
 */
const baseTemplate = ({
    title,
    content
}) => {

    return `
<!DOCTYPE html>
<html lang="es">

<head>

<meta charset="UTF-8">

<style>

body{

    margin:0;
    padding:0;
    background:#f4f6f9;
    font-family:Arial, Helvetica, sans-serif;

}

.container{

    max-width:700px;
    margin:40px auto;
    background:#ffffff;
    border-radius:8px;
    overflow:hidden;
    box-shadow:0 2px 8px rgba(0,0,0,.08);

}

.header{

    background:#1e3a8a;
    color:white;
    text-align:center;
    padding:30px;

}

.header h1{

    margin:0;

}

.content{

    padding:35px;
    color:#333;

}

.footer{

    background:#f8f9fa;
    text-align:center;
    padding:20px;
    font-size:13px;
    color:#777;

}

table{

    border-collapse:collapse;
    width:100%;
    margin-top:20px;

}

td{

    border:1px solid #ddd;
    padding:10px;

}

</style>

</head>

<body>

<div class="container">

<div class="header">

<h1>${title}</h1>

</div>

<div class="content">

${content}

</div>

<div class="footer">

Gestor Documental © ${new Date().getFullYear()}<br>

Este mensaje fue generado automáticamente.

</div>

</div>

</body>

</html>

`;

};

export default baseTemplate;