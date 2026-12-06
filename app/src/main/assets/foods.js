'use strict';
/* Valores por 100 g (o 100 ml). Fuentes:
   T = Tabla de Composición de Alimentos Colombianos, ICBF (TCAC 2015)
   P = ICBF, composición de 18 preparaciones tradicionales (la porción es una estimación)
   R = valores de referencia aproximados (tablas internacionales); revísalos con la etiqueta */
const SRC={T:'TCAC · ICBF',P:'ICBF · preparación tradicional',R:'Referencia aprox.',U:'Creado por ti'};
const F=(id,name,grp,k,p,f,c,por,s='R')=>({id,name,grp:[].concat(grp),k,p,f,c,por,s});
const FOODS=[
/* Cereales, raíces, tubérculos y plátanos */
F('arroz','Arroz blanco cocido','cer',153,3.2,2.1,30.5,[['1 taza',150],['1 plato',250]],'T'),
F('arepa_a','Arepa de maíz amarillo asada','cer',170,4.3,0.5,37,[['1 arepa mediana',90],['1 arepa grande',130]],'T'),
F('arepa_b','Arepa de maíz blanco trillado asada','cer',160,3.6,0.5,35.5,[['1 arepa mediana',90],['1 arepa grande',130]],'T'),
F('avena','Avena en hojuelas (cruda)','cer',343,12.6,5.7,60.4,[['4 cucharadas',40],['½ taza',45]],'T'),
F('papa','Papa cocida','cer',81,1.6,0,18.7,[['1 mediana',150],['2 medianas',300]],'T'),
F('papac','Papa criolla cocida','cer',67,1.4,0.1,15.3,[['4 unidades',100],['8 unidades',200]],'T'),
F('yuca','Yuca cocida','cer',140,0.7,0.2,33.9,[['1 trozo',100],['1 porción grande',150]],'T'),
F('platm','Plátano maduro cocido','cer',124,1,0.2,29.6,[['1 porción',100],['½ plátano',150]],'T'),
F('platv','Plátano verde cocido','cer',128,0.9,0.3,30.6,[['1 porción',100],['½ plátano',150]],'T'),
F('mazorca','Mazorca cocida','cer',96,3.4,1.5,21,[['1 mazorca',150]]),
F('pan','Pan blanco','cer',265,9,3.2,49,[['1 tajada',28],['1 pan francés',60]]),
F('pasta','Pasta cocida','cer',158,5.8,0.9,30.9,[['1 plato',200]]),
/* Lácteos */
F('leche','Leche entera','lac',61,3.2,3.3,4.8,[['1 vaso',250]]),
F('yogur','Yogur natural entero','lac',61,3.5,3.3,4.7,[['1 vaso',200],['1 pote',150]]),
F('queso','Queso fresco / campesino (aprox.)','lac',299,18.2,23.8,2.9,[['1 tajada',30],['1 porción',50]]),
/* Carnes, huevos, leguminosas, frutos secos */
F('huevo','Huevo cocido','pro',155,12.6,10.6,1.1,[['1 huevo',50],['2 huevos',100],['3 huevos',150]]),
F('pechuga','Pechuga de pollo cocida, sin piel','pro',165,31,3.6,0,[['1 filete',120],['1 filete grande',180]]),
F('muslo','Muslo de pollo cocido, sin piel','pro',179,24.8,8.2,0,[['1 muslo',90]]),
F('res','Carne de res magra asada (aprox.)','pro',195,29,8,0,[['1 filete',120],['1 porción grande',180]]),
F('molida','Carne molida de res cocida','pro',250,25.9,15.4,0,[['1 porción',100],['1 porción grande',150]]),
F('tilapia','Tilapia cocida','pro',128,26,2.7,0,[['1 filete',150]]),
F('atun','Atún en agua (escurrido)','pro',116,25.5,0.8,0,[['1 lata',110]]),
F('lenteja','Lenteja cocida','pro',116,9,0.4,20.1,[['1 taza',200]]),
F('frijol','Fríjol rojo cocido','pro',127,8.7,0.5,22.8,[['1 taza',200]]),
F('garbanzo','Garbanzo cocido','pro',164,8.9,2.6,27.4,[['1 taza',160]]),
F('mani','Maní tostado','pro',587,24,50,21,[['1 puñado',30]]),
F('whey','Proteína en polvo (etiqueta típica)',['pro','lac'],400,80,7,10,[['1 scoop',30]]),
/* Frutas y verduras */
F('banano','Banano maduro','fv',88,1.5,0.1,20.1,[['1 unidad',100]],'T'),
F('mango','Mango','fv',60,0.8,0.4,15,[['1 taza',165]]),
F('papaya','Papaya','fv',43,0.5,0.3,10.8,[['1 taza',145]]),
F('pina','Piña','fv',50,0.5,0.1,13.1,[['1 taza',165],['1 tajada',80]]),
F('naranja','Naranja','fv',47,0.9,0.1,11.8,[['1 unidad',130]]),
F('guayaba','Guayaba','fv',68,2.6,1,14.3,[['1 unidad',80]]),
F('fresa','Fresa','fv',32,0.7,0.3,7.7,[['1 taza',150]]),
F('manzana','Manzana','fv',52,0.3,0.2,13.8,[['1 unidad',180]]),
F('tomate','Tomate','fv',18,0.9,0.2,3.9,[['1 mediano',120]]),
F('cebolla','Cebolla','fv',40,1.1,0.1,9.3,[['1 porción',40]]),
F('zanahoria','Zanahoria cruda','fv',41,0.9,0.2,9.6,[['1 unidad',70]]),
F('lechuga','Lechuga','fv',15,1.4,0.2,2.9,[['1 taza',50]]),
F('brocoli','Brócoli cocido','fv',35,2.4,0.4,7.2,[['1 taza',150]]),
F('espinaca','Espinaca cruda','fv',23,2.9,0.4,3.6,[['1 taza',40]]),
F('habichuela','Habichuela cocida','fv',35,1.9,0.3,7.9,[['1 taza',125]]),
F('remolacha','Remolacha cocida','fv',44,1.7,0.2,10,[['1 unidad',100]]),
/* Grasas */
F('aguacate','Aguacate Hass','gra',160,2,14.7,8.5,[['½ unidad',100],['¼ unidad',50]]),
F('aceite','Aceite vegetal','gra',884,0,100,0,[['1 cucharada',14],['1 cucharadita',5]]),
F('mantequilla','Mantequilla','gra',717,0.9,81,0.1,[['1 cucharadita',5],['1 cucharada',14]]),
F('mantmani','Mantequilla de maní','gra',588,25,50,20,[['1 cucharada',16]]),
/* Azúcares y bebidas */
F('panela','Panela (aprox.)','azu',357,0.4,0.1,90,[['1 cucharada',15]]),
F('azucar','Azúcar','azu',387,0,0,100,[['1 cucharadita',4]]),
F('aguapanela','Aguapanela (aprox., 20 g de panela por vaso)','azu',29,0,0,7.2,[['1 vaso',250]]),
F('jugo','Jugo de naranja natural','fv',45,0.7,0.2,10.4,[['1 vaso',250]]),
F('tinto','Tinto sin azúcar','beb',2,0.1,0,0,[['1 pocillo',100],['1 taza',200]]),
F('gaseosa','Gaseosa','azu',42,0,0,10.6,[['1 vaso',250]]),
/* Preparaciones tradicionales (ICBF, por 100 g; porción estimada) */
F('bandeja','Bandeja paisa',['cer','pro','gra'],198,11.7,11,13,[['1 plato (est.)',500]],'P'),
F('ajiaco','Ajiaco santafereño',['cer','pro','fv'],69,6.4,0.8,9.1,[['1 plato (est.)',450]],'P'),
F('sancocho','Sancocho valluno de gallina',['cer','pro','fv'],113,16.4,4,2.9,[['1 plato (est.)',450]],'P'),
F('tamal','Tamal tolimense',['cer','pro'],108,5.7,3.8,12.7,[['1 tamal (est.)',250]],'P'),
F('lechona','Lechona tolimense',['pro','cer'],224,21.8,12,7.3,[['1 porción (est.)',200]],'P'),
F('atollado','Arroz atollado',['cer','pro'],109,10.1,4.3,7.5,[['1 plato (est.)',300]],'P'),
F('mute','Mute santandereano',['pro','cer'],101,8.1,6.1,3.5,[['1 plato (est.)',400]],'P'),
F('mazamorra','Mazamorra chiquita',['pro','cer'],105,9.8,5,5.1,[['1 plato (est.)',400]],'P'),
F('rondon','Rondón',['pro','cer'],126,8.2,2.1,18.5,[['1 plato (est.)',400]],'P'),
F('mote','Mote de queso',['lac','cer'],89,5.4,3.9,8,[['1 plato (est.)',350]],'P'),
F('sbagre','Sancocho de bagre',['pro','cer'],125,16.9,6.3,0.1,[['1 plato (est.)',400]],'P'),
F('viudo','Viudo de bocachico',['pro','cer'],117,13.2,4.1,6.7,[['1 plato (est.)',350]],'P'),
F('clavado','Arroz clavado',['cer','pro'],179,6.4,5.5,25.9,[['1 plato (est.)',300]],'P')
];
