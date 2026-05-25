Simuladores Matemáticos
Dos calculadoras que hice: una para la ley de enfriamiento (temperatura final de un objeto) y otra para calcular combinaciones (como las de la lotería Powerball).

Estructura del proyecto
Tengo tres archivos principales:

index.html – la estructura de la página

css/styles.css – los estilos y colores

js/scripts.js – toda la lógica matemática

Las carpetas están organizadas así: una carpeta css, una carpeta js, y el index.html en la raíz.

Ejercicio 1 – Transferencia de Calor
Este simulador calcula la temperatura de un objeto después de cierto tiempo dentro de un ambiente con temperatura constante. La fórmula que usé es la Ley de Enfriamiento de Newton:

T = Ts + (T0 - Ts) * e^(-k * t)
Donde:

T0 es la temperatura inicial del objeto (por ejemplo 120°F)

Ts es la temperatura del entorno (por ejemplo 38°F)

k es una constante de enfriamiento (por ejemplo 0.45)

t es el tiempo en horas (por ejemplo 3 horas)

Para implementarlo en JavaScript, primero capturo los valores con document.getElementById y los convierto a números. Luego hago el cálculo usando Math.exp() para la función exponencial. Finalmente redondeo el resultado al entero más cercano con Math.round().

Si pruebas con los valores del ejemplo (120, 38, 0.45, 3) el resultado que obtienes es 59°F.

También agregué algunas validaciones: si el usuario deja campos vacíos, si la constante k es negativa o si el tiempo t es negativo, aparece un mensaje de error en lugar de un resultado erróneo.

Ejercicio 2 – Calculador de Combinaciones
Este segundo simulador calcula cuántas combinaciones posibles hay en un sorteo de dos grupos independientes. La fórmula matemática es la de combinaciones:

C(n, r) = n! / (r! * (n - r)!)
Y el total final se obtiene multiplicando C(n1, r1) por C(n2, r2).

En el caso del Powerball, los valores típicos son n1=59, r1=5 para los números principales, y n2=35, r2=1 para el Powerball. El resultado total es 175,223,510 combinaciones posibles.

Para este ejercicio hice mi propia función de factorial usando un ciclo for, porque la tarea pedía no usar librerías externas. La función factorial recibe un número, va multiplicando desde 1 hasta ese número, y devuelve el resultado. Luego uso esa función dentro de la fórmula de combinaciones.

También aquí hice validaciones: si el usuario pone r > n en algún grupo, el programa avisa que no se pueden elegir más objetos de los disponibles. Si los campos están vacíos o tienen valores negativos, también muestra un error.

Tecnologías que usé
Todo el proyecto está hecho con HTML5, CSS3 y JavaScript puro. No usé ningún framework ni librería externa para mantenerlo limpio y que cumpla con lo que pedían.

Para el CSS manejo bien el Box Model (márgenes, rellenos, bordes) y usé Flexbox y Grid para organizar los elementos. También tiene media queries para que se vea bien en celular, tablet y computadora.

La paleta de colores tiene tonos cálidos y fríos: un fondo crema, un header gris azulado, acentos en coral para el ejercicio de calor y en verde sage para el de combinaciones.

Cómo se ve en diferentes pantallas
En una computadora las dos tarjetas aparecen una al lado de la otra, ocupando todo el ancho. Cuando la pantalla es más chica (tablet o celular), las tarjetas se apilan verticalmente y los formularios cambian a una sola columna para que sea más fácil escribir desde el teléfono.

En resumen
La página tiene dos calculadoras funcionales, cada una con su fórmula, sus validaciones y su estilo visual. Los resultados se muestran con animaciones suaves y se puede modificar cualquier valor cuantas veces quiera el usuario.