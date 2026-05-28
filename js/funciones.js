
$("#boton_menu").click(function () {
    $("#menu_principal").toggleClass("mostrar");

    $(this).toggleClass("fa-bars");
    $(this).toggleClass("fa-xmark");
});

$("#boton_info").click(function () {
    $("#cuadro_info").toggleClass("mostrar");
});

/*funciones del modal*/ 
$("#boton_modal").click(function () {
    $("#modal").addClass("mostrar");
});

$("#cerrar_modal").click(function () {
    $("#modal").removeClass("mostrar");
});
/*animaciones wow*/
new WOW({
    animateClass: "animate__animated"
}).init();
/*funciones pal acordeon*/
$(".boton_acordeon").click(function () {
    var posicion = $(this).index();

    $(".boton_acordeon").removeClass("activo");
    $(this).addClass("activo");

    $(".contenido_acordeon").slideUp(300);
    $(".contenido_acordeon").eq(posicion).slideDown(300);
});
/*funciones pa que jale el formulario*/
$(document).ready(function () {

    $("#form_contacto").submit(function (e) {
        e.preventDefault();

        let nombre = $("#nombre").val();
        let telefono = $("#telefono").val();
        let correo = $("#correo").val();
        let mensaje = $("#mensaje").val();

        if (nombre == "") {
            alert("Escribe tu nombre");
            $("#nombre").focus();
            return false;
        }

        if (telefono == "") {
            alert("Escribe tu teléfono");
            $("#telefono").focus();
            return false;
        }

        if (mensaje == "") {
            alert("Escribe tu mensaje");
            $("#mensaje").focus();
            return false;
        }

        if (correo == "") {
            alert("Escribe tu correo");
            $("#correo").focus();
            return false;
        }

        alert("Mensaje enviado correctamente");
        $("#form_contacto")[0].reset();
        return false;
    });

});